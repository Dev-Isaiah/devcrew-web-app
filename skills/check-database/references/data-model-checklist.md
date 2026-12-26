# Data model checklist

The full question list behind the `check-database` skill. Use it during a review to mark each item Pass, Fail or N/A, then fill in the findings table at the end.

## Contents
- How to use this list
- 0. Map
- 1. Money
- 2. Migrations
- 3. History and IDs
- 4. Snapshots
- 5. Idempotency
- 6. Transactions and concurrency
- 7. Tenant isolation
- 8. Constraints
- 9. Personal data
- 10. Before calling it done
- Findings report

## How to use this list

Mark each item Pass, Fail or N/A for the tables and code in scope. Every Fail becomes a row in the findings report. Read the actual schema and migration files; don't review from memory.

## 0. Map

| Entity | Holds money? | Becomes a commitment? | Owner (tenant / user / global) | Published IDs? | Copies of other data? | Personal data? |
|---|---|---|---|---|---|---|
| | | | | | | |

## 1. Money

- [ ] No money stored in a binary float type (`real`, `double precision`, `float`).
- [ ] Money is an integer of minor units (for example `total_cents`) or an exact decimal type in the database.
- [ ] App code does money math in integers, never on float numbers.
- [ ] Integer size fits the largest plausible total (64-bit when 32-bit could overflow).
- [ ] If more than one currency is possible, a currency code is stored with each amount.
- [ ] Rounding happens in exactly one named function with a written rule and tests for halfway cases.
- [ ] Formatting (currency symbol, separators) happens only for display.
- [ ] No code path saves a price, total or discount taken from client input.

## 2. Migrations

- [ ] Every schema change in this PR is a migration file in the repo.
- [ ] The generated SQL was read, not just the ORM (the library that maps code objects to tables) schema diff.
- [ ] No manual dashboard or SQL editor changes on shared databases; schema-sync commands are local only.
- [ ] Breaking changes use expand, migrate, contract across releases (add the new thing, move data and code over, remove the old thing later).
- [ ] New columns are nullable or have a default, so old code still running during the deploy can insert.
- [ ] No dropped column name, enum value or JSON key is reused with a new meaning.
- [ ] Code that loads a whole record (ORM model, JSON document) and saves it back keeps fields it doesn't know about.
- [ ] JSON columns: shape validated on write, a version field in the document, every reader handles older shapes.
- [ ] Backfills and type changes on large tables run in batches and were timed on a copy of real-sized data.
- [ ] No `DROP` or rename of a column or table holding real data without a written plan and human approval.
- [ ] The migration was applied to a non-production database first.
- [ ] The migration tool's consistency check (if it has one) passes in CI.

## 3. History and IDs

- [ ] Published IDs (IDs that users, other records or other systems already use) are never deleted or reused; replaced ones get `deprecated_at`.
- [ ] Published versions (catalogs, price lists, templates, terms) are immutable; changes create a new version.
- [ ] Records reference the exact version they used.
- [ ] References use IDs, not copied names or labels.
- [ ] Corrections are new rows (revision, credit, reversal), not in-place edits of committed rows.
- [ ] Foreign keys from business records use `RESTRICT` or `NO ACTION`, not `CASCADE`, unless a human chose cascade on purpose.
- [ ] Anything with no delete path in the app also has no delete permission in the database.
- [ ] Immutable or append-only records don't embed personal details that may need erasing; they point to a person row instead.

## 4. Snapshots

- [ ] Committed records (orders, invoices, signed quotes) store the values used at commitment: unit price, quantity, tax, discount, exchange rate, description, source version ID.
- [ ] Nothing updates those values after commitment.
- [ ] A test changes the source price after commitment and proves the committed total is unchanged.
- [ ] Every other copied value (stored totals, counters, names copied across tables) has named code that keeps it in sync, in the same transaction as the source.

## 5. Idempotency

- [ ] Every create action that can be retried accepts an idempotency key (a unique ID per intended action, so a repeat is recognized and not done twice).
- [ ] The key is stored in the same transaction as the created record, unique per tenant or user.
- [ ] Same key and same request returns the original result.
- [ ] Same key and a different request returns an error.
- [ ] Keys expire after a documented window.
- [ ] A natural unique constraint backs it up where one exists.
- [ ] A test sends the same create twice and proves one record exists.
- [ ] Incoming webhooks and queue messages record their message ID under a unique constraint, in the same transaction as the work.

## 6. Transactions and concurrency

*Patterns and fixes: `concurrency-patterns.md`.*

- [ ] Multi-row changes that must succeed together run in one transaction.
- [ ] Transactions are short: none spans user think time, several HTTP requests or a slow external call.
- [ ] The database's isolation level (how much transactions running at once can see of each other) is known and written in the findings (Postgres default: read committed).
- [ ] No read, change in app, write back on shared values (stock, balances, counters, JSON documents); each uses an atomic update, a version check or a row lock.
- [ ] Records that two people may edit at once have a version check, and the code confirms one row changed.
- [ ] Every check-then-write rule (check a condition, then write; two requests can both pass the check) (stock, free slot, unused code, limit, last admin) is protected by a constraint, a lock on the rows checked, or serializable isolation with retry.
- [ ] Retries cover only transient errors (deadlock, serialization failure), are capped and back off.
- [ ] Emails, payments and other external side effects happen after commit or are idempotent.
- [ ] A test fires the same action in parallel and proves the invariant (the rule that must always be true, like "stock never below zero") holds.

## 7. Tenant isolation

- [ ] Every tenant-owned table has a `NOT NULL` tenant or owner column with an index.
- [ ] Database-enforced access rules are on for every tenant-owned table reachable by users.
- [ ] Insert and update rules stop writing a row into another tenant.
- [ ] Code using admin or service credentials filters by tenant itself; those credentials are server-only.
- [ ] Business-unique values are unique per tenant.
- [ ] Views and helper functions don't bypass the access rules by accident.
- [ ] Tests prove tenant A cannot read or change tenant B's rows (see `test-first`).

## 8. Constraints

- [ ] Required columns are `NOT NULL`.
- [ ] Value rules are `CHECK` constraints (for example amounts at least zero, status in an allowed set).
- [ ] Uniqueness rules are `UNIQUE` constraints, not only app checks.
- [ ] Relations are foreign keys with a deliberate `ON DELETE`.
- [ ] Every rule the data must obey is declared somewhere the database enforces it, or listed as a multi-row rule handled in section 6.

## 9. Personal data

- [ ] Each personal-data column has a written purpose; nothing is collected "just in case".
- [ ] Each has a retention period and a purge or anonymize job (or a ticket for one).
- [ ] A person's data can be corrected, and erased on request, without breaking committed history.
- [ ] Personal data isn't copied into logs, analytics exports or other tables without the same rules.

## 10. Before calling it done

- [ ] Every Fail is fixed or listed with an owner.
- [ ] Checklist re-run after fixes.
- [ ] Project's full check command passes.

## Findings report

| # | Severity (blocker / should fix / nit) | Table or file:line | What's wrong | Fix | Verified by |
|---|---|---|---|---|---|
| 1 | | | | | |

**Needs a human decision:** rounding and pricing rules, destructive changes, production migrations, data retention and classification.

*See also: PostgreSQL docs (numeric types, constraints, transactions); MDN (JavaScript Number); Stripe currency docs (minor units); Amazon Builders' Library, "Making retries safe with idempotent APIs"; Stripe engineering blog on idempotency; Martin Fowler's site, "Parallel Change"; Supabase row-level security docs.*
