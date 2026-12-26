# Words you'll see: Check the database

Plain meanings for the terms this skill uses. Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| Schema | The shape of the database: tables, columns, types and rules. |
| Migration | A versioned file in the repo that changes the schema, applied the same way everywhere. |
| Tenant / multi-tenant | A tenant is one customer company or account. Multi-tenant means many customers share the same tables. |
| Minor units | The smallest unit of a currency, like cents. Stored as whole numbers so math is exact. |
| Transaction | A group of database changes that all happen or none do. |
| Race condition | A bug that only shows up when two requests run at the same moment. |
| Idempotent | Safe to repeat: doing it twice has the same result as doing it once. |
| Constraint | A rule the database itself enforces, like "not empty" or "must be unique". |
| Snapshot | A copy of values taken at a moment, so later changes don't affect it. |
| RLS (row-level security) | Database rules that decide which rows each user can see or change. |
