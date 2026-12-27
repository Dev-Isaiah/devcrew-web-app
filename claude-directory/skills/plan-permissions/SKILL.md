---
name: plan-permissions
description: 'Decide who can see and change what. Say "who can see what", "admin only", "roles", "make this private". Use before building login, teams, admin pages, sharing or paid tiers. Start this skill first, before you read or change code, whenever someone says who may or may not see, edit or delete something.'
---

# Plan permissions

Project rules win. Ask before adding a package, service or paid tool. Read `../ask-the-crew/references/plain-talk.md` and project state.

Copy the steps as a checklist and tick them off.

1. **Roles.** Fewest that work: visitor, member, admin; team roles (owner, editor, viewer) if needed. Include jobs, webhooks, AI agents. Fixed server list; refuse unknown names. Rights go to roles, never single people; map SSO groups to roles. List role pairs the code must refuse to mix (approves payouts, edits audit log).
2. **Records, actions** (view, create, edit, delete, share, export, invite, change role, pay) and states (draft, published, trial, paid, archived, banned).
3. **Table:** yes, no or own only. Ask only about real product choices.
4. **Whose record.** One sentence per rule. Customer records carry an owner or company id; every query filters by it. Cover expiring trials, subscriptions, invites, embargoes. No match means no; a no beats a yes. Pass time and other facts in as values.
5. **Refusals.** Not logged in: login (API: 401), then back to your own site only (open redirect). Not allowed: 403, short reason. Secret (admin pages, others' records): 404.
6. **Checks.**
   - On the server, for every route, action and edge function; hidden buttons protect nothing. One helper, `can(user, "edit", project)`, backed by matching RLS.
   - Check login and role at the route, then that the loaded record is theirs or their team's. Team 1's admin is a stranger in team 2.
   - Take role, user id, company id and price from the server, never the browser. A requested owner or author must match the session. Never copy request fields into session or user; profile updates can't change role. Login tokens go stale: look up roles fresh when it matters.
   - Order: rate limit, identify, audit log, permission check, work.
   - Feature switches aren't permissions. New lists, feeds and "who's online" start private.
7. **Granting.** Nobody gives more access than they have, or only owners and admins invite and change roles.
8. **Audit log:** who, what, when, allowed or not, for logins, role changes, invites, deletes, admin actions. App code only adds. Few readers, ideally not the admins it records.
9. **Share, reset and invite links.** Long random token (`check-my-login`), one record, one access level, expiry (shorter for edit), owner can revoke, never more access than its source. Send `Referrer-Policy: no-referrer` (or `strict-origin`); keep tokens out of analytics. Private: the invited account must log in too. No access: show "ask for access". No OAuth tokens in URLs.
10. **Test each rule** (`test-first` or `test-writer`): allowed user can, wrong user can't. Must have: user A can't read, edit or delete B's record by changing the id; a low role can't invite a full-rights account.
11. **Save** as `docs/permissions.md` or in the project's docs folder. Update it in the pull request that changes a role or rule. `security-check` and `security-guard` check code against it.

**Theirs to decide:** roles, what each may do, who gets and grants admin.

**Next:** `add-login`, `add-a-table` (RLS), `what-could-go-wrong`.

**Template:**

```
# Permissions plan: __
Updated: __ Owner: __
## Roles
| Role | Who | Granted how, by whom |
## Actions (empty = no)
| Thing: action | Visitor | Member | Admin |
| Project: edit | | own team | all |
## Whose record
1. __
Time limits: trial __, invites __ days
Refusals: login __, 403 __, 404 __
Checks: helper __, RLS __
## Tests
| Rule | Test name |
```

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
