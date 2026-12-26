---
name: add-a-table
description: 'Add a database table that is locked from day one. Say "add a table", "who can see these rows". Use automatically when creating or changing a table, view or migration.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: database-engineer
  level: basic
---

# Add a table

> **In plain English:** Make every new table safe on the day it is created, not after someone notices a leak. It's like fitting a lock and writing the keycard list for a new room before anyone moves furniture in.
>
> **Use it when:** you write `CREATE TABLE`, or add a view or database function users can reach.
> **You get:** a migration with access rules, tests as three different callers, and a filled checklist for the pull request.
> **Usually takes:** 30 to 60 minutes per table.
> **Phase:** Design, Build

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define a table template, tenancy model, migration tool, test layout or data classes, use those. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

Postgres with row-level security (for example in Supabase) is the worked example in `references/new-table-checklist.md`. On another database, apply the same ideas with its own access-control features.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Any `CREATE TABLE`, or a new view or database function that users can reach through an API.
- Moving a table into a schema (a named group of tables) that the API exposes.
- Adding tenant-owned data to an existing table that had none.

Skip it for temporary tables that no user-facing role can reach. Run `check-database` too when the table holds money, commitments or published IDs.

## Workflow

Copy this checklist into the response and tick it off:

```
New table progress:
- [ ] 1. Basics: purpose, owner, tenant-scoped or not, data class, personal-data purpose and retention
- [ ] 2. Schema: id, tenant/owner column NOT NULL, timestamps, constraints ("only one" rules included)
- [ ] 3. Access rules on, deny by default
- [ ] 4. One policy per operation (or none, on purpose)
- [ ] 5. Grants only to roles that need them
- [ ] 6. Indexes on policy columns and foreign keys
- [ ] 7. All of it in one migration, applied to a non-production database first
- [ ] 8. Tests as user A, user B and anonymous, asserting row counts
- [ ] 9. Security advisor or linter: no new warnings
- [ ] 10. Check, fix, re-check; filled checklist in the PR
```

### 1. Basics

Write one line on what the table stores, who owns it, and whether each row belongs to one tenant or one user.

Give it a **data class**. Use the project's classes if they exist, otherwise: Public, Internal, Confidential, Restricted. Restricted or regulated data (personal, health, payment, government or law-enforcement data) stops here for a human decision; see `legal-check`.

If any column holds personal data, write down for each one:
- Why it is needed (its purpose).
- How long it is kept (retention).
- How it gets deleted or anonymized.

Leave out columns the purpose doesn't need. **Why:** data you never store can't leak or be demanded later.

### 2. Schema

- Primary key (the unique ID of each row, for example a UUID).
- Tenant or owner column, `NOT NULL`, with a foreign key (a link to the tenants table that the database checks).
- Created and updated timestamps.
- Ask while you're here: is this table in the backups, and does the login the app uses *own* it? The app's login should be able to use tables, not change or drop them. Tables are the most painful thing to change later, so spend the extra five minutes now.
- Other records are referenced by ID with a foreign key, not by copying their name or text. **Why:** copies go stale.
- Constraints (rules the database enforces): `NOT NULL` on required columns, `CHECK` on value rules, uniqueness per tenant (`UNIQUE (tenant_id, number)`).
- **"Only one" rules are constraints, not app checks.** "One active price list per tenant" or "each code used once" becomes a unique constraint. Use a partial unique index (uniqueness only for rows matching a condition) when the rule covers only some rows. **Why:** two requests at the same moment both pass a check done in app code.
- A JSON column is fine for data with no fixed shape, but the database won't check its structure. Name the code that validates it on write, and keep a version key inside it. Use it for data you read and write as one whole thing (a webhook payload, an imported document). Anything you'll filter, sort or join on (status, dates, amounts, owner) goes in its own real column. **Why:** JSON values can't have foreign keys or real types, are hard to index (date ranges and `lower()` don't work through a JSON index), and repeat every key name in every row, so the table gets several times bigger.
- **No "custom fields" table** (one row per entity, field name, value as text) for things you already know you need. "Flexible" usually means the requirements aren't known yet; add a column when they are. Text values lose type checks, and every read needs the table once per field.
- **A generated ID hides duplicates.** If the thing has a real-world unique value (an order number, a slug, an email per tenant, an external ID from Stripe), add a `UNIQUE` constraint on it next to the ID. Otherwise the same purchase saved twice gets two IDs and nothing stops it.
- Records that must not disappear get an `archived_at` or `deprecated_at` column instead of a delete path. Personal fields on those rows must still be erasable or anonymizable.
- Changing an existing table: new columns are nullable (allowed to be empty) or have a default. **Why:** the previous release's code keeps running during the deploy and would fail to insert.

### 3. Access rules on, deny by default

Turn on row-level security in the **same migration** that creates the table. In Postgres, RLS on with no policy means nobody but the table owner and bypass roles sees or changes anything. That is the safe starting point. Add access only on purpose.

**Why same migration:** if RLS comes in a later migration, the table is wide open in between.

### 4. One policy per operation

Write separate policies for select, insert, update and delete. Limit each to the role it is for (for example signed-in users only).
- **Select and delete** use a filter on existing rows (`USING`).
- **Insert** uses a check on the new row (`WITH CHECK`). **Why:** without it, a user can write a row into another tenant.
- **Update** needs both: which rows you may touch (`USING`), and what they may become (`WITH CHECK`).
- A logged-out caller has no user ID (the auth function returns null). Make sure policies can't accidentally match that.
- Many business tables should have **no** delete policy at all. Archive instead.
- Helper functions that look up membership with raised privileges (`security definer`: they run as their owner, not the caller) live in a schema the API does not expose. Give them a pinned, empty search path and fully qualified names. **Why:** otherwise a caller could run them directly, or trick them into using a look-alike table.
- **New database functions can be run by everyone by default.** Postgres grants `EXECUTE` on every new function to `PUBLIC`. In the same migration that creates a function, `REVOKE ALL ON FUNCTION ... FROM PUBLIC` and `GRANT EXECUTE` only to the role that needs it. **Why:** on Supabase, a function in an exposed schema that everyone may run can be called straight from the browser through the API, with its owner's powers if it's `security definer`.
- Views (saved queries that act like tables) run with the caller's permissions (in Postgres, `security_invoker`). **Why:** otherwise they may skip the table's policies.

### 5. Grants

Grant each role only what it needs. Some platforms grant broad table privileges to API roles by default, so check and revoke. The anonymous role gets nothing unless the table is truly public.

### 6. Indexes

Index:
- Every column a policy filters on (usually the tenant column).
  When you search inside one team's rows, put the team id **first** in the index: `(team_id, created_at)`.
- Every foreign key column.
- The membership table's user column.

**Why:** policies run on every query, so a missing index slows everything. Wrap per-request functions in a sub-select so they run once per query, not once per row (see the reference for the pattern).

### 7. Migration only

The table, policies, grants and indexes all ship in reviewed migration files. Apply them to a local, preview or staging database before production. No hand edits in a dashboard or SQL editor on shared databases. **Why:** hand edits can't be reviewed or repeated, so environments drift apart.

### 8. Tests as three callers

Seed (pre-fill with test data) two tenants, A and B, each with one member and one row. Then test every operation as:

| Caller | Must be true |
|---|---|
| Member of A | Sees and changes only A's rows; cannot insert a row for B; cannot move a row to B |
| Member of B | Sees 0 of A's rows; updates and deletes on A's rows affect 0 rows; cannot insert for A |
| Anonymous | Sees nothing and changes nothing |

If the table has an "only one" rule, also fire two identical inserts at the same time and assert exactly one row exists.

**Assert row counts, not "no error".** Blocked reads, updates and deletes usually return zero rows silently. Only a blocked insert or a failed `WITH CHECK` raises an error. A broken policy looks exactly like an empty list unless you count.

Also test that server code using admin credentials (which skip policies) filters by tenant.

### 9. Advisor or linter

Run the database's security and performance checks if the platform has them (for example Supabase's database advisors, also reachable through its CLI and MCP). Fix new warnings such as "RLS disabled", "unindexed foreign key" or per-row auth calls.

### 10. Check, fix, re-check

1. Fill in `references/new-table-checklist.md` in the PR description.
2. Put any unchecked box under Exceptions with a reason.
3. Fix, re-run the tests and the advisor.
4. Repeat until every box is checked or has a human-approved exception.

## Output

The filled `references/new-table-checklist.md` in the pull request, plus the migration and test files.

## Common mistakes

- **Enabling RLS in a later migration.** The table is open in between. Same migration, always.
- **Testing only the happy path.** User A seeing their rows proves nothing about isolation. Test as B and anonymous.
- **Treating "no error" as "blocked".** Count rows.
- **Forgetting `WITH CHECK` on insert or update.** Users can write into another tenant.
- **Querying as an admin role and trusting the policies.** Admin roles skip them.
- **A view or helper function in an exposed schema** that quietly skips policies.
- **Checking "is it taken?" in app code, then inserting.** Two requests race past the check. Use a unique constraint.
- **Collecting personal fields "in case".** Every one needs a purpose and a deletion date.
- **Personal details hidden in a JSON column.** Nobody's list shows them, so nobody deletes them.

## Stays human

Claude drafts the migration, policies and tests. People decide:
- The data class, and whether restricted or regulated data may be stored at all.
- The purpose and retention period of each personal-data column.
- Who may read, write and delete (the access model itself).
- Any exception to a checklist box.
- Applying the migration to production.

## Next step

- Table holds money, orders or published IDs → `check-database`.
- Code that reads or writes the table → `security-check` before merge.
- Migration ready for production → `ship-it`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
