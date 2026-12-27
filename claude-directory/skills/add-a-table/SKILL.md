---
name: add-a-table
description: 'Add a database table that is locked from day one. Say "add a table", "who can see these rows". Use automatically when creating or changing a table, view or migration. Start this skill first when a request matches.'
---

# Add a table

For new or changed tables, views or functions users can reach, tables moved into an API-exposed schema, or tables gaining tenant data. Project rules win. First read `../ask-the-crew/references/plain-talk.md` and the project state.

Examples are Postgres/Supabase; elsewhere use that database's access controls. Copy the steps as a checklist and tick them off.

1. **Basics.** What it stores, owner, tenant or user scope, data class (project's, else Public, Internal, Confidential: customer business data, Restricted). Restricted or regulated (personal, health, payment, government): stop for a human decision before building (`legal-check`). Personal columns: purpose, retention, how erased or anonymized. Drop unneeded columns.
2. **Schema.**
   - Primary key, `NOT NULL` tenant/owner foreign key, created and updated `timestamptz not null default now()`, `NOT NULL` and `CHECK` rules. Money in integer minor units, never float.
   - Reference records by ID, not copied text; `on delete restrict`, not `cascade`.
   - Real-world unique values get `UNIQUE`: per tenant for order numbers, slugs or emails, table-wide for external IDs (e.g. Stripe); generated IDs hide duplicates.
   - "Only one" rules: unique constraints or partial unique indexes, never app checks, which race.
   - JSON only for data read and written whole, with named validation on write and a version key. Filtered, sorted or joined fields get real columns. List personal data inside it.
   - No "custom fields" table for known needs; add columns.
   - Must not disappear: `archived_at`, no delete path; personal fields stay erasable.
   - Existing table: new columns nullable or defaulted, so the old release works.
   - Check it's in backups and the app's login can't own, change or drop tables.
3. **RLS on in the same migration**, deny by default. Later leaves a gap.
4. **One policy per operation**, limited to its role.
   - Select, delete: `USING`. Insert: `WITH CHECK`, or users write into other tenants. Update: both, plus a select policy.
   - A null user ID (logged out) must never match. Decide whether to allow delete; many business tables shouldn't.
   - `security definer` helpers: non-exposed schema, `search_path = ''`, fully qualified names.
   - New functions: in the same migration `REVOKE ALL ... FROM PUBLIC`, then grant `EXECUTE` only to the role needing it. By default anyone can run them, even from a browser.
   - Views: `security_invoker = true` (Postgres 15+) or outside exposed schemas, else they skip policies.
5. **Grants.** Revoke platform defaults, grant only what's needed, nothing to anonymous unless truly public. Never grant `TRUNCATE`: RLS doesn't check it.
6. **Indexes** on policy columns, foreign keys and the membership table's user column. Team searches: team ID first. Wrap per-request functions, `(select auth.uid())`, to run once per query.
7. **Migration files only**, read line by line. Hand-write policies the tool can't express. Local, preview or staging first. No dashboard edits or schema sync on shared databases.
8. **Test as three callers.** Seed tenants A and B, one member and one row each. Run the checklist's caller table. Never test as an admin role: it skips policies.
   - Assert row counts, not "no error": blocked reads, updates and deletes silently return 0 rows. Only blocked inserts and failed `WITH CHECK` raise errors.
   - Each "only one" rule: two identical inserts at once on separate connections, exactly one row.
   - Admin credentials only in server code that filters by tenant; test that B can't load A's record through it.
9. **Run the security and performance advisors** or linter. Fix new warnings.
10. **Fill in `references/new-table-checklist.md`** (has SQL patterns) in the PR. Fix and re-run tests and advisors until every box is ticked or has a human-approved exception.

**Output:** migration, tests, filled checklist.

**Theirs to decide:** data class, storing restricted data, purpose, retention, who may read, write and delete, exceptions, applying to production.

**Next:** money, commitments, orders or published IDs: `check-database`. Code using the table: `security-check` before merge. Production: `ship-it`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
