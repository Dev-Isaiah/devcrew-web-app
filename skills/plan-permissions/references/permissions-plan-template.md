# Permissions plan: (app name)

Last updated: ______  Owner: ______

## Kinds of users
| Role | Who | How they get it |
|---|---|---|
| Visitor | Not logged in | |
| Member | | Signs up |
| Admin | | Granted by: ______ |

## Role-by-action table
Empty means **no**.

| Thing → action | Visitor | Member | Admin |
|---|---|---|---|
| Project: view | | own team | all |
| Project: edit | | own team | all |
| Project: delete | | owner only | all |

## Whose record rules
1. Every customer record has `company_id`; every query filters by the session's company.
2. ...

## Time-limited access
- Trial ends → read-only. Invite links expire after ___ days.

## Refusals
Not logged in → login. Forbidden but known → 403. Secret → 404.

## Where checks live
Helper: `can(user, action, record)` in ______. RLS policies: ______.

## Tests
| Rule | Test name |
|---|---|
| 1 | member of company A can't read company B's project |
