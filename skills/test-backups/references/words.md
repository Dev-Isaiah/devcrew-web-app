# Words you'll see: Test backups

Plain meanings for the terms this skill uses. Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| Restore drill | A practice run: restore a backup somewhere safe and check it worked. Like a fire drill. |
| RPO (recovery point objective) | How much recent work you can afford to lose. |
| RTO (recovery time objective) | How long you can afford to be down. |
| PITR (point-in-time recovery) | A backup type that lets you restore to any moment within a window, not just last night. |
| Replica | A live copy of the database that stays in sync. Not a backup (see below). |
| Retention | How long backups are kept before they are deleted. |
| Partial restore | Bringing back only some rows (one customer, one table) from an older moment. |
| Dump | A file export of the database, made with a tool such as `pg_dump`. |
| Soft delete | Hiding a deleted record and keeping it for a while, so a delete can be undone. |
