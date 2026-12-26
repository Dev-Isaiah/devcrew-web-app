# Words you'll see: Add a table

Plain meanings for the terms this skill uses. Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| Tenant | One customer company or account. A tenant-scoped table has rows that each belong to one tenant. |
| RLS (row-level security) | The database checks a rule for every row a caller tries to read or write. |
| Policy | One RLS rule, such as "signed-in users may select rows from their own tenant". |
| Deny by default | Start with nobody allowed, then open only what's needed. |
| Grant | Permission for a database role to use a table at all (select, insert, update, delete). |
| Role | A database identity, such as `anon` (logged out) or `authenticated` (signed in). |
| Migration | A versioned file in the repo that changes the database, applied the same way everywhere. |
| Index | A lookup structure that makes filtering on a column fast. |
| Data class | A label for how sensitive the data is (Public, Internal, Confidential, Restricted). |
