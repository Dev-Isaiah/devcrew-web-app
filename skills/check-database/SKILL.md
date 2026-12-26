---
name: check-database
description: 'Check tables and saving code for double bookings, money and privacy bugs. Say "can this double-book", "is this schema OK", "why is the total wrong". Use automatically for any question about double bookings or wrong totals, and when writing code for money, orders or stock.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: database-engineer
  level: intermediate
---

# Check the database

> **In plain English:** Check how data is stored and saved, so a bug in app code can't quietly corrupt money or leak one customer's records to another. Think of the database as a bank ledger: every entry is exact to the cent, nothing is erased (you add a correcting entry), and each customer has their own locked safe-deposit box.
>
> **Use it when:** you add or change tables, write a migration, or write code that saves money, orders, stock or bookings.
> **You get:** a findings table (blockers first) with fixes, plus migrations and tests where in scope.
> **Usually takes:** 20 to 60 minutes.
> **Phase:** Design, Build

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define money rules (currency, rounding), a migration tool, a tenancy model or naming conventions, follow those. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Designing or changing tables, columns, relations or indexes.
- Any migration file in a pull request.
- Code that computes, stores or displays money.
- Anything that turns into a commitment: an order, invoice, signed quote, contract, payment.
- An endpoint or action that creates records, or that checks something and then writes (stock, bookings, limits, approvals).
- Data shared by more than one customer, company or account (multi-tenant).

Skip it for pure UI changes that read existing data through an already-reviewed layer. For a brand-new table, also run `add-a-table`.

## Workflow

Copy this checklist into the response and tick it off:

```
Data model review progress:
- [ ] 1. Map: money, commitments, tenant-owned, published IDs, copies, personal data
- [ ] 2. Money: exact types, one rounding point
- [ ] 3. Schema changes: migrations only, old and new code compatible, safe order
- [ ] 4. History: append-only versions, deprecate don't delete
- [ ] 5. Snapshots at the moment of commitment; every other copy has an update path
- [ ] 6. Idempotent creates (safe retries)
- [ ] 7. Transactions and race conditions
- [ ] 8. Tenant isolation enforced in the database
- [ ] 9. Constraints in the database
- [ ] 10. Personal data: purpose, minimum, retention, erasure
- [ ] 11. Findings written (references/data-model-checklist.md); fixes made; re-checked
```

### 1. Map what's at stake

Read the schema, the migrations and the code that writes data. Make a small table with one row per entity (a kind of record, like Order or Customer). For each, note:
- Does it hold money?
- Does it become a commitment?
- Who owns it (tenant or user)?
- Which of its IDs are published (shown to users, stored in other records, sent to other systems)?
- Which of its values are copies of data held elsewhere?
- Which columns hold personal data?

This map decides which later steps matter most.

### 2. Money

- **Floats break money.** Floating point numbers (JavaScript numbers, `real`, `double precision`, `float`) store most decimals as close guesses. In JavaScript, `0.1 + 0.2` is not exactly `0.3`. Tiny errors add up and show on invoices.
- **Store integer minor units** (cents for USD) in an integer column, and name it clearly (`price_cents`). An exact decimal type (`numeric` in Postgres) is also safe in the database. Convert to integer minor units before doing math in a language with float numbers.
- **Not every currency has two decimals** (some have zero). If more than one currency is possible, store the currency code next to the amount and look up its minor unit.
- **Pick an integer size that fits the largest total.** A 32-bit integer tops out around 21 million dollars in cents. Use a 64-bit integer (`bigint`) when totals could get near that. Past about 9 quadrillion (2 to the 53rd), a JavaScript number can't hold an integer exactly, so 64-bit IDs and very large values travel in JSON as strings.
- **Round once**, in one named, tested function, using a written rounding rule. Everything else passes integers around. **Why:** rounding in several places gives totals that differ by a cent depending on the screen.
- **Format only for display.** Never parse a formatted string (like "$1,204.50") back into money.
- **Keep what the sum was made of.** Store the rate, price and tax used on each sale, so anyone can work out the total again next year.
- **Check that the totals agree, on a schedule.** Compare your orders with what the payment company says, daily or monthly. An error found in a day is one refund; found in a year it's a project.

### 3. Schema changes: migrations only, both directions compatible

- Every schema change is a migration file in the repo, reviewed in the pull request, and applied the same way to every environment. No hand edits in a dashboard or SQL editor on shared databases. Schema-sync tools (which push your local schema straight to a database) are for local work only. **Why:** hand edits can't be reviewed, repeated or undone, so environments drift apart.
- **Old and new code run at the same time** during a deploy, and old rows outlive the code that wrote them. So:
  - New code must read old rows (backward compatibility).
  - Old code must survive rows written by new code (forward compatibility).
  - In practice: new columns are nullable (allowed to be empty) or have a default.
  - Never reuse a dropped column name, enum value (one option in a fixed list) or JSON key for a new meaning.
  - Widening a type (32-bit to 64-bit) can break old readers that still expect the narrow type.
- **Code that loads a whole record and saves it back must not drop fields it doesn't know.** This bites JSON columns and ORM models (code objects that map to table rows) during a rolling deploy (servers updated one at a time).
- **JSON columns have no enforced shape.** The structure is only checked when read. Every reader must handle every shape ever written. So validate on write, keep a version field in the document, and keep documents small.
- Make breaking changes in steps, called expand, migrate, contract:
  1. Expand: add the new column or table.
  2. Migrate: backfill (fill in existing rows) and switch readers and writers.
  3. Contract: remove the old one in a later release.
- A backfill `UPDATE` over a big table rewrites every row, and some type changes copy the whole table. Run them in batches, and time them on a copy first. **Why:** one giant update can lock the table and take the app down.
- A migration that drops or renames something holding real data needs a written plan and a human yes.

### 4. History: append-only versions, deprecate don't delete

"Append-only" means you only add new rows; you never edit or erase old ones.

- **Published IDs are permanent.** Once an ID is used by another record, a user or another system (a product code, option ID, price list ID, API field name), never delete or reuse it. Mark it deprecated (a `deprecated_at` timestamp), hide it from new use, and keep it findable. **Why:** old orders and other systems still point at it and would break.
- **Reference by ID, not by copied text.** An ID means nothing to people, so it never has to change. A name copied into many rows goes stale in some of them.
- **Published versions are never edited.** A catalog, price list, template or terms document gets a new version row for each change. Records point to the exact version they used.
- **Corrections are new records** (a revision, a credit note, a reversal), not edits to the old one.
- Foreign keys (columns that point at a row in another table) from business records use `ON DELETE RESTRICT` (or no action), not `CASCADE`. **Why:** with cascade, deleting a parent silently wipes its history.
- **Append-only clashes with erasing a person's data.** Keep personal details out of records that never change. Point to a person row that can be erased or anonymized instead, so a deletion request doesn't mean rewriting history. See step 10.

### 5. Snapshots and copies

- **Snapshot at commitment.** When a record becomes a promise (an order is placed, an invoice issued, a quote signed), copy onto it the values that mattered at that moment: unit price, quantity, tax rate, discount, exchange rate, description, and the version ID they came from. **Why:** later catalog or price changes must never change a committed record. A test should change the source price after committing and prove the committed total did not move.
- **Any other copy is a cache that needs an update path.** A stored total, a counter, a name copied into another table: each one names the code that keeps it in sync. That code updates the copy in the same transaction as the source. **Why:** otherwise a crash halfway leaves them disagreeing. At small and medium scale, prefer not copying at all and join (look it up from the other table) instead.

### 6. Idempotent creates (safe retries)

Networks fail and people double-click, so any create can arrive twice. A request can even succeed while its response is lost, so the client retries something that already happened. Without this, you get duplicate orders and double charges.

1. The client generates a unique idempotency key (a random ID for this one intended action) and sends it with the request.
2. The server stores the key (scoped to the tenant or user) in the **same transaction** as the created record, with a unique constraint on it.
3. Same key, same request: return the original result. Don't create again.
4. Same key, different request: reject with a clear error.
5. Keys expire after a window the project chooses.

Where a natural unique value exists (an order number per tenant), a unique constraint backs this up. Incoming webhooks and queue messages get the same treatment: record the message ID in a table with a unique constraint, in the same transaction as the work it triggers.

### 7. Transactions and race conditions

Details and patterns are in `references/concurrency-patterns.md`. The short version:

- **All or nothing.** Changes that must happen together (create an order, copy its lines, mark the quote converted) run in one transaction. Keep it short. Never hold one open across a user's think time, several HTTP requests or a slow external call (it blocks other users).
- **Know the isolation level** (how much transactions running at the same time can see of each other). Many databases, including Postgres, default to read committed, which still allows the two bugs below.
- **Lost update.** Code reads a value, changes it in the app, and writes it back (load, change, save in an ORM is the usual shape). Two requests at once and one change vanishes. Fix with one of:
  - An atomic update, done in one statement: `SET stock = stock - 1`.
  - A row lock: `SELECT ... FOR UPDATE`.
  - A version check: `WHERE version = $n`, then confirm one row changed.
- **Check-then-act (write skew).** Code checks a rule, then writes. Examples: enough stock left, a delivery slot still free, a coupon code not yet used, a credit limit not exceeded, the account keeps at least one admin. Two requests both pass the check, and the rule breaks. Fix with:
  - A database constraint, when the rule fits one.
  - A lock on the rows the check read.
  - Serializable isolation (the strictest level) plus a retry.
  - When the check is "no such row exists yet", there is nothing to lock, so use a constraint or serializable.
- **Retry only what can succeed next time.** Retry deadlocks (two transactions each waiting on the other) and serialization failures, a few times with backoff (waiting longer each time). Don't retry constraint violations; they will fail again. Emails, payments and other side effects outside the database are not undone with the transaction, so send them after commit or make them idempotent.
- **Test it with parallel requests.** Race bugs don't show up in one-at-a-time tests, and attackers can fire bursts on purpose. Fire the same action at the same time and assert the invariant (the rule that must always hold) still holds.

### 8. Tenant isolation

- Every tenant-owned row has a tenant (or owner) column, `NOT NULL`, indexed.
- The **database** enforces who can see and change which rows (for example Postgres row-level security, RLS). **Why:** then one bug in app code can't leak data. App code also filters by tenant, as a second lock.
- Admin or service connections usually skip those database rules. Code using them must filter by tenant itself, and those credentials never reach a browser.
- Business-unique values are unique per tenant: `UNIQUE (tenant_id, order_number)`.
- Isolation is only proven by a test with two tenants (see `test-first`).

### 9. Constraints in the database

Put rules where every writer must obey them, including scripts, SQL fixes and other services: `NOT NULL`, `CHECK (amount_cents >= 0)`, `UNIQUE`, and foreign keys with a deliberate `ON DELETE`. The database can only protect a rule you have declared. App validation gives nice error messages; database constraints give guarantees. Use both. Rules that span several rows usually can't be a simple constraint; handle them with step 7.

### 10. Personal data

- Each personal column has a stated purpose. Collect only what that purpose needs. **Why:** data you never stored can't leak, be breached or be demanded.
- Each has a retention period (how long it's kept) and a purge or anonymize job (or a ticket for one).
- There is a way to correct wrong data, and to erase a person on request without breaking history (step 4).

### 11. Check, fix, re-check

1. Write findings with `references/data-model-checklist.md`.
2. Fix what is in scope.
3. Re-run the checklist on the changed schema and code.
4. Run the project's check command.
5. Repeat until clean, or until only human decisions remain.

**An old proof only counts for the old code.** If a test proved something earlier ("two people can't book the same time") and the saving code has changed since, say so and run it again. Never repeat an old result as if it were new.

## Output

Use the findings table in `references/data-model-checklist.md`. Blockers first: float money, missing tenant enforcement, destructive migrations, commitments that can still change, and unguarded check-then-act on money or stock.

## Common mistakes

- **Dollars as decimals in app code.** Off-by-a-cent totals. Use integers end to end; format at the edge.
- **Load, change, save.** Two saves at once and one is lost. Use an atomic update, a lock or a version check.
- **Check, then insert.** Two requests both pass the check. Put the rule in a constraint, lock, or use serializable.
- **Retrying every error.** Retrying a constraint violation never helps. Retrying an overload makes it worse.
- **Relying on database access rules while connecting as an admin role.** Admin connections skip them. Filter in code too.
- **Deleting a catalog item.** Old orders break. Deprecate and keep the ID.
- **Re-pricing committed orders when the catalog changes.** The customer's signed total moves. Snapshot at commitment.
- **A new required column with no default.** Old code still running during the deploy fails to insert.
- **A create button with no idempotency.** Double taps make duplicates. Send a key.
- **"The app validates it" as the only guard.** A manual SQL fix skips the app. Add the constraint.
- **Right shape taken for right value.** `10/06` is a valid date in two different months, and a required field people don't want to fill gets fake answers. Look at a handful of real rows.

## Stays human

Claude reviews, drafts migrations and writes tests. People decide:
- Pricing formulas, currency handling and rounding rules.
- Dropping, renaming or deleting anything that holds real data.
- Applying a migration to production.
- Anything that changes a real customer's order, invoice or payment.
- Raising the isolation level for a whole app (it changes performance and retry behavior).
- What data may be stored at all, how long it is kept, and its classification (see `legal-check`).

## Next step

- New table in the change → `add-a-table`.
- Findings need tests (two tenants, parallel requests, snapshot unchanged) → `test-first`.
- Migration ready for production → `ship-it`. New personal data → `legal-check`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
