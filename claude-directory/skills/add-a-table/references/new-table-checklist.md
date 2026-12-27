# New table checklist

Copy into the PR.

Table: / Stores: / Owner: / Ticket: / Tenant-scoped: / Data class: / Restricted data (yes or maybe: stop): / Personal columns and purpose: / Retention and purge:

- [ ] Schema, constraints, "only one" rules; table comment `'class: confidential'`
- [ ] RLS and policies in same migration; delete decided
- [ ] Functions and views locked down
- [ ] Grants minimal; anonymous none; admin credentials server-only
- [ ] Indexes; no new advisor warnings
- [ ] Migration check passes; non-production first
- [ ] 12 caller tests, race test, admin-code test pass
- [ ] Human approved PR

|Caller|select|insert|update|delete|
|-|-|-|-|-|
|A|only A's rows|own works, B's fails|own works, move to B fails|as decided|
|B on A's rows|0|fails|0|0|
|Anonymous|0 or error|fails|fails or 0|fails or 0|

**Exceptions:** box, why, approved by, fix date

## SQL patterns

Confirm syntax in current docs. Outside Supabase, replace `auth.uid()`.

```sql
create schema if not exists private;
create function private.my_tenants() returns setof uuid
language sql stable security definer set search_path = '' as $$
 select tenant_id from public.tenant_members
 where user_id = (select auth.uid()) $$;
revoke all on function private.my_tenants() from public;
grant usage on schema private to authenticated;
grant execute on function private.my_tenants() to authenticated;

alter table quotes enable row level security;
revoke all on quotes from anon, authenticated;
grant select, insert, update on quotes to authenticated;
-- Also add select and insert policies.
create policy quotes_update on quotes for update to authenticated
 using (tenant_id in (select private.my_tenants()))
 with check (tenant_id in (select private.my_tenants()));
```

pgTAP (`supabase test db`): act as a user with `set local role authenticated; set local request.jwt.claim.sub = '<user>';`. Blocked insert: `throws_ok(sql, '42501', null, 'name')`; keep the null. Blocked update: count its `returning 1` rows, expect 0.
