# Concurrency patterns

Explains the bugs that happen when two requests change the same data at the same moment (concurrency), and how to fix each. Used by step 7 of `check-database`.

## Contents
- Why this matters
- What each isolation level still lets through
- Pattern 1: lost update (read, change, write back)
- Pattern 2: check-then-act (write skew)
- Retrying safely
- Processing a message or webhook exactly once
- Testing for races

## Why this matters

A transaction gives two promises that are easy to mix up. **Atomicity** means all of its writes happen or none do, so a failed transaction can be retried without leaving half a change behind. **Isolation** is about two transactions running at the same time, and most databases only give a partial version of it by default. Race bugs are rare in normal use and nearly impossible to catch with one-at-a-time tests, but anyone can send a burst of parallel requests on purpose, so treat them as security bugs when money, stock or access is involved.

## What each isolation level still lets through

Plain-English names for the anomalies:
- **Dirty read:** you see another transaction's writes before it commits.
- **Read skew:** two reads in one transaction see the database at different moments (a total that doesn't add up).
- **Lost update:** two read-change-write cycles overlap and one change disappears.
- **Write skew:** two transactions each check a rule, each write something different, and together they break the rule.

| Level | Dirty read | Read skew | Lost update | Write skew |
|---|---|---|---|---|
| Read committed (default in Postgres and many others) | prevented | possible | possible | possible |
| Snapshot isolation (Postgres calls it repeatable read) | prevented | prevented | depends on the database | possible |
| Serializable | prevented | prevented | prevented | prevented |

"Depends" is real: Postgres repeatable read aborts one of two conflicting updates, while MySQL's repeatable read does not. Check the actual database, not the level's name. Long read-only jobs (exports, backups, integrity checks) should read from one snapshot (a frozen view of the data at one moment) so their totals are consistent.

## Pattern 1: lost update (read, change, write back)

Shape: load a row, compute a new value in app code, save it. Typical in ORMs (`item = find(); item.qty -= 1; item.save()`), in counters, balances, and in JSON columns where the app edits one key and writes the whole document back.

Fixes, best first:
1. **Atomic update in SQL.** `UPDATE items SET qty = qty - 1 WHERE id = $1 AND qty > 0` and check that one row changed. Works whenever the change can be written as one statement.
2. **Version check (optimistic locking: assume no clash, detect it on save).** Add a `version` integer. `UPDATE ... SET ..., version = version + 1 WHERE id = $1 AND version = $2`. Zero rows changed means someone else saved first: reload and retry, or tell the user. Good for forms two people may edit.
3. **Row lock (pessimistic locking: block others up front).** Inside a transaction, `SELECT ... FOR UPDATE` the row, then decide and write. Others wait. Easy to forget one path, and locks taken in different orders can deadlock (two transactions each wait forever for the other).

## Pattern 2: check-then-act (write skew)

Shape: a query checks a rule, the app decides, then writes. The write changes the answer the check would give, but a concurrent request already ran the same check. Your own examples: two orders both see one unit of stock left; two customers both see a delivery slot free; two admins both remove themselves because each saw another admin.

Fixes:
1. **A constraint that states the rule.** Uniqueness (`UNIQUE`, or a partial unique index, which applies uniqueness only to rows matching a condition, for "only one active per tenant"), a `CHECK`, or in Postgres an exclusion constraint (a rule that no two rows may overlap) for overlapping ranges. The second writer fails cleanly. Best when the rule fits.
2. **Lock what the check read.** `SELECT ... FOR UPDATE` on the rows the decision depends on. Only works when those rows exist; a check for "no row yet" has nothing to lock.
3. **Serializable isolation, plus a retry loop.** The database detects the conflict and aborts one transaction with a serialization failure; the app retries it. Keep these transactions short.
4. **Lock a stand-in row** (a row per slot or per account that every writer must lock first). Last resort: it leaks locking into the data model.

## Retrying safely

- Retry deadlocks, serialization failures and brief connection drops. Don't retry constraint violations or validation errors; they will fail again.
- Cap the attempts and back off between them; retrying an overloaded database adds load.
- Make the retried unit the whole transaction, not the last statement.
- Side effects outside the database (email, payment, third-party calls) are not undone by a rollback. Do them after commit, or record an "outbox" row (a to-send list stored in the database) in the transaction and send from it, with an idempotency key.
- A timeout doesn't mean it failed. It may have committed; idempotency keys make the retry safe.

## Processing a message or webhook exactly once

Queues and webhook senders redeliver. Inside one database transaction: insert the message ID into a `processed_messages` table with a unique constraint, then do the work, then commit. A redelivery hits the unique constraint (or finds the ID) and is skipped. Acknowledge the message only after commit. Old IDs can be purged after the sender's redelivery window.

## Testing for races

- Fire the same action N times in parallel (for example with `Promise.all` or several database connections) and assert the invariant: stock never below zero, one booking per slot, exactly one record per idempotency key.
- Run it several times; one pass proves little.
- For version checks, simulate two editors: load twice, save both, expect one to be rejected.
