# New table checklist (worked example: Postgres with row-level security, as in Supabase)

The checklist every new table fills in, used by the `add-a-table` skill. Copy it into the pull request. Row-level security (RLS) means the database checks a rule for every row a caller tries to read or write.

## Contents
- How to use this file
- 1. The basics
- 2. Schema
- 3. Row-level security
- 4. Grants
- 5. Indexes
- 6. Migration
- 7. Tests (three callers)
- 8. Advisors and sign-off
- Exceptions

## How to use this file

Copy it into the pull request description (or a docs file per table) every time a table is added. Every box must be checked before merge, or listed under Exceptions with a human's OK. The example is filled in for a `quotes` table in a quote builder where each row belongs to one customer company (tenant). Replace names with yours, and confirm current syntax in your database's docs. A tenant is one customer company or account.

## 1. The basics

| Field | Your answer |
|---|---|
| Table name | `quotes` |
| What it stores (one line) | *A sales rep's draft or sent quote for one customer.* |
| Owner (person) | |
| Ticket | |
| Tenant-scoped? | Yes (every row belongs to one company) |
| Data class | *Confidential* |
| Could it ever hold restricted or regulated data (personal, health, payment, government)? | No. *If yes or maybe: stop and get a human decision before building.* |
| Personal-data columns, each with its purpose | *`contact_email`: sending the quote to the customer.* (Drop any column the purpose doesn't need.) |
| Retention period and how rows are purged or anonymized | *Contact fields cleared 2 years after the quote closes, by a scheduled job.* |

*Data classes: use the project's own. If none exist: **Public** (fine to publish), **Internal** (staff only), **Confidential** (customer business data such as quotes and prices), **Restricted** (regulated or highly sensitive; human decision required).*

## 2. Schema

- [ ] `id` primary key (for example `uuid default gen_random_uuid()`).
- [ ] `tenant_id uuid not null` with a foreign key to the tenants table, `on delete restrict`.
- [ ] `created_at` and `updated_at` (`timestamptz not null default now()`).
- [ ] Money columns are integers of minor units (`total_cents bigint not null check (total_cents >= 0)`). No float types.
- [ ] Foreign keys to business records use `on delete restrict`, not `cascade`.
- [ ] Records that must not disappear get `archived_at` or `deprecated_at` instead of a delete path.
- [ ] Business-unique values are unique per tenant: `unique (tenant_id, quote_number)`.
- [ ] Every "only one" rule is a constraint, not an app check. Example: one draft per opportunity, `create unique index on public.quotes (tenant_id, opportunity_id) where status = 'draft';`
- [ ] Other records are referenced by ID with a foreign key, not by a copied name or label.
- [ ] Any JSON column has named validation on write and a version key inside the document.
- [ ] Personal fields on rows that are archived rather than deleted can still be erased or anonymized.
- [ ] Changing an existing table: new columns are nullable or have a default, so the previous release still works mid-deploy.

## 3. Row-level security

- [ ] RLS enabled in the same migration: `alter table public.quotes enable row level security;`
- [ ] Separate policies for select, insert, update, delete, each with `to authenticated` (or the right role).
- [ ] Per-request functions wrapped in a sub-select (a query inside brackets), for example `(select auth.uid())`, so they run once per query instead of once per row.
- [ ] Insert and update policies have `with check` so no one writes into another tenant.
- [ ] Update has a matching select policy (Supabase requires one for updates to work).
- [ ] Membership lookup lives in one `security definer` helper (a function that runs with its owner's rights, not the caller's), in a schema the API does **not** expose, with `set search_path = ''` and fully qualified names (`public.table`, not just `table`), so it can't be tricked into using a look-alike table.
- [ ] Any view on this table is created `with (security_invoker = true)` (Postgres 15 and later; the view then runs with the caller's permissions, so policies still apply), or is kept out of exposed schemas.
- [ ] Decided on purpose whether a delete policy exists at all.

```sql
-- Helper: create once, reuse for every tenant table.
-- Lives in a non-exposed schema so it can't be called through the API.
create schema if not exists private;

create or replace function private.user_tenant_ids()
returns setof uuid
language sql stable security definer
set search_path = ''
as $$
  select tm.tenant_id
  from public.tenant_members tm
  where tm.user_id = (select auth.uid())
$$;

-- Policies run with the privileges of the user making the query,
-- so signed-in users need permission to use the helper (and nobody else does).
revoke execute on function private.user_tenant_ids() from public;
grant usage on schema private to authenticated;
grant execute on function private.user_tenant_ids() to authenticated;

alter table public.quotes enable row level security;

create policy "quotes_select_own_tenant" on public.quotes
  for select to authenticated
  using (tenant_id in (select private.user_tenant_ids()));

create policy "quotes_insert_own_tenant" on public.quotes
  for insert to authenticated
  with check (tenant_id in (select private.user_tenant_ids()));

create policy "quotes_update_own_tenant" on public.quotes
  for update to authenticated
  using (tenant_id in (select private.user_tenant_ids()))
  with check (tenant_id in (select private.user_tenant_ids()));

-- Delete: decide per table. Many business tables should have NO delete policy.
-- create policy "quotes_delete_own_tenant" on public.quotes
--   for delete to authenticated
--   using (tenant_id in (select private.user_tenant_ids()));
```

*Note: `auth.uid()` is Supabase's helper for the signed-in user's ID and returns null when nobody is signed in. On plain Postgres, use your own way of passing the user ID (for example a session setting).*

## 4. Grants

- [ ] Checked which privileges the platform granted by default on the new table, and revoked what isn't needed.
- [ ] The anonymous role (`anon` in Supabase) has no privileges unless the table is truly public.
- [ ] Server-side admin or service credentials (which bypass RLS) are used only in server code, and that code filters by `tenant_id` itself.

```sql
-- Start from nothing, then grant only what the app needs.
-- (Some platforms grant every privilege to every API role on new tables.
-- TRUNCATE is not checked by row-level security, so never leave it granted.)
revoke all on public.quotes from anon, authenticated;
grant select, insert, update on public.quotes to authenticated;
```

## 5. Indexes

- [ ] Index on every column a policy filters on: `create index on public.quotes (tenant_id);`
- [ ] Index on every foreign key column.
- [ ] Index on the membership table's user column: `create index on public.tenant_members (user_id);`

## 6. Migration

- [ ] Table, RLS, policies, grants and indexes are all in migration files in the repo (from the project's migration tool, or a hand-written SQL migration for policies the tool can't express).
- [ ] The SQL was read line by line and committed in the PR.
- [ ] The migration tool's consistency check (if any) passes.
- [ ] Applied to a local, preview or staging database first. No schema-sync shortcuts and no SQL editor changes on shared databases.

## 7. Tests (three callers)

Seed two tenants (A and B), each with one member and one row. With Supabase, pgTAP tests (a testing tool that runs inside Postgres) run with `supabase test db`.

| Caller | select | insert | update | delete |
|---|---|---|---|---|
| Member of A | sees only A's rows (count = A's rows) | own tenant works; with B's `tenant_id` fails | own row works; moving it to B fails | per the delete decision |
| Member of B | A's rows: 0 | into A fails | A's row: 0 rows affected | A's row: 0 rows affected |
| Anonymous | 0 rows or permission error | fails | fails or 0 rows | fails or 0 rows |

- [ ] All 12 cells have a passing test.
- [ ] Tests assert exact row counts. Blocked reads, updates and deletes return 0 rows with no error; blocked inserts and failed `with check` raise an error.
- [ ] Server code that connects with admin credentials has a test proving tenant B cannot load tenant A's record through it.
- [ ] Each "only one" rule has a test that sends two identical inserts at the same time (separate connections) and asserts exactly one row exists.

```sql
-- pgTAP pattern: act as a signed-in user inside a test (Supabase)
begin;
select plan(3);

set local role authenticated;
set local request.jwt.claim.sub = '<tenant-B-user-uuid>';

select is_empty(
  $$ select * from public.quotes where tenant_id = '<tenant-A-uuid>' $$,
  'B cannot see A quotes');

-- 42501 = insufficient privilege, the error code for a row-level security violation.
-- Pass the error code AND a NULL message explicitly. With only two arguments, pgTAP guesses:
-- a 5-character second argument is read as an error code, anything else as the expected message.
select throws_ok(
  $$ insert into public.quotes (tenant_id, quote_number, total_cents)
     values ('<tenant-A-uuid>', 'Q-1', 100) $$,
  '42501', null, 'B cannot insert into A');

-- Count affected rows; a blocked update raises no error.
select results_eq(
  $$ with u as (update public.quotes set total_cents = 0
                where tenant_id = '<tenant-A-uuid>' returning 1)
     select count(*)::int from u $$,
  $$ values (0) $$,
  'B updates 0 of A rows');

select * from finish();
rollback;
```

## 8. Advisors and sign-off

- [ ] Security advisor on the branch or staging database: no new warnings (for example "RLS disabled in public").
- [ ] Performance advisor: no new warnings (for example "unindexed foreign keys", "auth RLS initplan").
- [ ] Data class recorded in the PR and as a table comment: `comment on table public.quotes is 'class: confidential';`
- [ ] A human approved the PR.

## Exceptions

*List any box you could not check, why, who approved it, and when it will be fixed.*

---
See also: Supabase docs, "Row Level Security", "RLS Performance and Best Practices", "Database Advisors", "Testing Overview"; PostgreSQL docs, "Row Security Policies", "Constraints" and "Partial Indexes".
