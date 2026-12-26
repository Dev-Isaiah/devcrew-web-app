# Words you'll see: Plan permissions

Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| Authentication (AuthN) | Proving who you are (logging in). |
| Authorization (AuthZ) | Deciding what you're allowed to do once you're in. |
| Role / RBAC | A kind of user, like admin or member, with a set list of allowed actions. |
| ABAC | Rules based on details of the user and the record, like "is this their company's invoice". |
| Multi-tenant | Many customers share one app and one database; each must only see their own data. |
| IDOR | Changing an id in a request to reach someone else's record. |
| Privilege escalation | Getting more power than you should: a member acting as admin (vertical) or as another member (horizontal). |
| Row-level security (RLS) | Database rules that decide which rows each user can read or change. |
| 403 / 404 | Server answers meaning "not allowed" and "not found". |
| Open redirect | A link on your site that sends people to any address an attacker chooses. |
