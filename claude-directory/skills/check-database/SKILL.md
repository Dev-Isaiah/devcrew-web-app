---
name: check-database
description: 'Check tables and saving code for double bookings, money and privacy bugs. Say "can this double-book", "is this schema OK", "why is the total wrong". Use automatically for any question about double bookings or wrong totals, and when writing code for money, orders or stock. Start this skill first when a request matches.'
---

# Check the database

Stop app bugs from corrupting money or leaking one customer's records to another. Project rules win (`CLAUDE.md`, docs, project skills: currency, rounding, migration tool, tenancy, naming). First read `../ask-the-crew/references/plain-talk.md` and the project state.

Use for table changes, migrations, shared customer data, and code that handles money, commitments, creates or check-then-write actions. Skip pure UI changes that read through a reviewed layer.

Read the real schema, migrations, generated SQL and saving code, not memory. Copy the steps as a checklist and tick them off. Mark each rule Pass, Fail or N/A; every Fail is a finding.

1. **Map.** One table row per entity: holds money? becomes a commitment (order, invoice, signed quote, contract, payment)? owner (tenant, user, global)? published IDs (shown to users, stored elsewhere, sent to other systems)? copies of other data? personal data?

2. **Money.**
   - Never floats (`real`, `double precision`, `float`, JavaScript decimals). Store integer minor units, clearly named (`price_cents`), or exact `numeric` converted to them before app math.
   - If several currencies are possible, store the code beside each amount and look up its minor unit (some have no decimals).
   - Use `bigint` if totals could near 21 million dollars in cents. In JSON, send 64-bit IDs and values past 2^53 as strings.
   - Round once, in one named function with a written rule and halfway-case tests. Never parse formatted text back.
   - Never save a price, total or discount from client input.
   - Keep the rate, price and tax behind each sale. Compare orders with the payment company's records daily or monthly.

3. **Schema changes.**
   - Use only migration files in the repo, reviewed in the pull request, applied the same way everywhere, non-production first. No hand edits on shared databases; schema-sync tools are local only. Any migration consistency check passes in CI.
   - Old and new code overlap during a deploy, so each must handle the other's rows. New columns are nullable or have a default. Never reuse a dropped column name, enum value or JSON key. Widening a type can break old readers.
   - Load-and-save code keeps unknown fields.
   - JSON columns: validate on write, keep a version field, stay small, read every past shape.
   - Breaking changes: expand (add new), migrate (backfill, switch readers and writers), contract (remove old in a later release).
   - Batch big backfills and type changes, timed on a real-sized copy first; one giant update can lock the table.
   - Dropping or renaming anything with real data needs a written plan and a human yes.

4. **History.**
   - Never delete or reuse a published ID: set `deprecated_at`, hide from new use, keep findable. Reference by ID, not copied text.
   - Never edit published versions (catalog, price list, template, terms); add a version. Records point to the exact version used.
   - Corrections are new records (revision, credit note, reversal).
   - Foreign keys from business records use `RESTRICT` or `NO ACTION`, not `CASCADE` (it silently wipes history), unless a human chose it.
   - If the app has no delete path, give it no delete permission.
   - Keep personal details out of permanent records; point to a person row that can be erased or anonymized.

5. **Snapshots and copies.**
   - At commitment, copy unit price, quantity, tax rate, discount, exchange rate, description and source version ID. Nothing changes them later. Test: change the source price; the committed total stays the same.
   - Any other copy (total, counter, name) names the code that syncs it in the source's transaction, or a crash leaves them disagreeing. At small or medium scale, prefer a join.

6. **Safe retries.** Any create can arrive twice, even after success.
   - The client sends a random idempotency key per intended action. Store it, unique per tenant or user, in the **same transaction** as the record.
   - Same key and request: return the original result. Same key, different request: clear error. Keys expire after a documented window the project chooses.
   - Add a natural unique constraint where one exists. Test: send twice, one record.
   - Webhooks and queue messages: in one transaction, insert the message ID under a unique constraint, then do the work. Skip repeats. Acknowledge after commit. Purge IDs only after the sender's redelivery window.

7. **Transactions and races.** Treat races on money, stock or access as security bugs: attackers can send bursts.
   - Changes that belong together share one short transaction, never open across user think time, several HTTP requests or a slow external call.
   - Write the isolation level in the findings and check the database's actual behavior. Read committed (Postgres default) allows read skew, lost updates and write skew. Repeatable read allows write skew; it stops lost updates in Postgres, not MySQL. Serializable stops all. Long exports, backups and integrity checks read from one snapshot.
   - **Lost update** (load, change, save). Best first: atomic update (`SET qty = qty - 1 WHERE id = $1 AND qty > 0`); version check (`WHERE id = $1 AND version = $2`, raising the version), required where two people may edit; `SELECT ... FOR UPDATE` on every write path, in a consistent order to avoid deadlocks. For the first two, confirm one row changed; if a version check changed none, reload and retry or tell the user.
   - **Check-then-act** (stock, free slot, coupon, credit limit, last admin). Best first: a constraint (`UNIQUE`, partial unique index, `CHECK`, Postgres exclusion constraint for overlaps); lock the rows read; short serializable transaction plus retry; last resort, a stand-in row every writer locks. A row that doesn't exist yet can't be locked: use a constraint or serializable.
   - Retry only deadlocks, serialization failures and brief connection drops: the whole transaction, a few times, with backoff. Never retry constraint or validation errors, or an overload. A timeout may have committed, so retry with the idempotency key.
   - Emails, payments and outside calls don't roll back. Send after commit, or from an outbox row saved in the transaction, with an idempotency key.
   - Test by firing the same action in parallel, several times; the rule must hold. Version check: load twice, save both, one is rejected.

8. **Tenant isolation.**
   - Every tenant-owned row has an indexed `NOT NULL` tenant or owner column.
   - The **database** enforces who reads and changes rows (such as Postgres RLS) on every tenant-owned table users can reach, so one app bug can't leak data. Insert and update rules block writing into another tenant. App code filters too.
   - Admin and service connections usually skip these rules: filter by tenant there, and never let those credentials reach a browser. Check that views and helper functions don't bypass the rules.
   - Business values are unique per tenant: `UNIQUE (tenant_id, order_number)`.
   - Test with two tenants: A can't read or change B's rows.

9. **Constraints.** Declare every rule in the database, since scripts and manual SQL skip the app: `NOT NULL`, `CHECK` (`amount_cents >= 0`, allowed statuses), `UNIQUE`, foreign keys with a deliberate `ON DELETE`. Keep app validation for friendly errors. Read a few real rows too: valid shape can hide wrong values.

10. **Personal data.** Each column has a written purpose, a retention period and a purge or anonymize job (or ticket). Collect nothing "just in case". Data can be corrected, and erased on request without breaking history. Logs, exports and other copies follow the same rules.

11. **Fix and re-check.** Fix what is in scope, re-run this checklist on the changes, run the project's check command. Repeat until clean or only human decisions remain; every open Fail has an owner. If saving code changed since a test, run it again. Never report an old result as new.

**Report**, blockers first (float money, missing tenant enforcement, destructive migrations, commitments that can change, unguarded check-then-act on money or stock):

| # | Severity (blocker / should fix / nit) | Table or file:line | What's wrong | Fix | Verified by |
|---|---|---|---|---|---|

Then list **Needs a human decision**.

You review, draft migrations and write tests. **Theirs to decide:** pricing, currency and rounding rules; dropping, renaming or deleting real data; applying migrations to production; changing a real customer's order, invoice or payment; raising the isolation level app-wide (affects performance and retries); what data is stored, how long, and its classification.

**Next:** new table: `add-a-table`. Tests: `test-first`. Migration ready for production: `ship-it`. New personal data: `legal-check`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
