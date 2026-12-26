---
name: plan-permissions
description: 'Decide who can see and change what. Say "who can see what", "admin only", "roles", "make this private". Use before building login, teams, admin pages, sharing or paid tiers.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: security-architect
  level: intermediate
---

# Plan permissions

> **In plain English:** A guest list and a floor plan for your app: who gets in, which rooms each person may enter, and what the bouncer says when someone tries a door they shouldn't. Written down once, outside the code, so every new page follows the same rules.
>
> **Use it when:** before building anything with more than one kind of user, or where users must not see each other's data.
> **You get:** a permissions plan (`references/permissions-plan-template.md`), the checks to put in code, and one test per rule.
> **Usually takes:** 30 to 90 minutes.
> **Phase:** Plan, before Build (Lock 1)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Don't add a package, service or paid tool without asking. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Why this matters

Broken access control is the number one risk in the OWASP Top 10. In AI-built apps the usual hole is simple: the page hides a button, but the API behind it lets anyone call it, or a user changes `?id=41` to `?id=42` and sees someone else's invoice. Permissions are unique to each app, so no library can decide them for you. They have to be written down.

## Workflow

Copy this checklist into the response and tick it off:

```
Permissions progress:
- [ ] 1. List the kinds of users
- [ ] 2. List the things (records) and actions
- [ ] 3. Fill the role-by-action table
- [ ] 4. Add the "whose record" rules
- [ ] 5. Decide what a refusal looks like
- [ ] 6. Decide where each check lives
- [ ] 7. Write one test per rule
- [ ] 8. Save the plan where code reviewers will see it
```

### 1. Kinds of users (roles)

Start with the fewest that work: often **visitor** (not logged in), **member**, **admin**. Add team roles (owner, editor, viewer) only if the product needs them. Include machines: background jobs, webhooks, AI agents. Each gets a role too.

### 2. Things and actions

List the main records (projects, invoices, messages, files) and the actions on each: view, create, edit, delete, share, export, invite, change role, pay. Include states that change access: draft vs published, trial vs paid, archived, banned.

### 3. Role-by-action table (RBAC)

Fill the table in `references/permissions-plan-template.md`: yes, no, or "own only". Default every empty cell to **no**. Ask the user only about cells that are a real product choice.

- **Give access through roles, not to single people.** Each role is a named bundle of permissions; users get a role. Then "who can do what" is one table to review, and changing what an editor may do is one edit. If a customer's company already has its own groups (from their single sign-on), map those groups onto your roles rather than giving rights to the groups directly.
- **Role names come from a fixed list** on the server. Refuse any role name the app doesn't define.
- **Roles that must never mix** (for example, whoever approves payouts can't also edit the audit log): write the pair down and have the code refuse to give both to one person.

### 4. Whose record (ABAC)

Roles say *what kind* of user; attribute rules say *which records*. Write each one as a sentence: "A member can edit a project only if they are on that project's team." "An invoice is visible only to users in the invoice's company." Every record that belongs to a customer carries an owner or company id, and every query filters by it. This is where multi-customer apps leak.

Time-limited access counts here too: trials ending, subscriptions lapsing, invites expiring, embargoed content.

Rules like these look at four things: **who** (user, role, how they logged in), **what** (the record), **which action**, and **the situation** (time, place). Three habits keep them safe:
- **Default is no, and a "no" beats a "yes".** If no rule says yes, refuse; if any rule says no, refuse. (Only an extra layer on top of roles may default to yes, because the roles still guard everything.)
- **Pass "now" and other situation facts in as values**, so a test can pretend it's 11 p.m.
- **Rules stay simple and tested.** Big rule sets break quietly. A rule can stop matching after a data format change and let bad requests through for weeks before anyone notices. Keep rules in version control, review changes, and let the tests in step 7 fail loudly when a rule stops working.

### 5. What a refusal looks like

| Situation | Response |
|---|---|
| Not logged in | Send to login, then back (only to your own site's pages, never any URL from the query string: that's an open redirect) |
| Logged in, not allowed, and it's fine they know the thing exists | 403 with a short reason |
| They shouldn't even know it exists (admin pages, other customers' records) | 404 |

Status codes: **401** means "we don't know who you are" (log in). **403** means "we know who you are, and you can't". Don't mix them up.

### 6. Where each check lives

- **On the server, every time.** Hiding a button is for looks; the server decides. Every API route, server action and edge function checks.
- **Two layers:** a route-level check (is this person logged in, are they an admin for anything under `/admin`) and a record-level check after loading the record (is this *their* record).
- **Role and wall are two different questions.** *Role:* may this kind of person do this? *Wall:* is this thing in their team at all? An admin of team 1 is still a stranger in team 2. Check both, every time.
- **One place for the rules.** A helper like `can(user, "edit", project)` that every route calls, instead of if-checks copied around.
- **Database as backstop:** with Supabase or Postgres, row-level security (RLS) policies that match the same rules (`add-a-table` sets them up). If code forgets a check, the database still says no.
- **Put admin and API routes under clear prefixes** (`/admin`, `/api`) so a missing check sticks out in review.
- **Never trust the browser** for role, user id, company id, price or "isAdmin". Read them from the server session. If a request names an owner or author, check it matches the logged-in user, or ignore it and use the session.
- **Order on every request:** rate limit → work out who it is (login) → write the audit log → check permission → do the work. Logging comes before the permission check so refused attempts are recorded too; they're often the first sign of an attack.

### 6b. Who can hand out access

Inviting people and changing roles is where users promote themselves. Rule: **nobody can give more access than they have** (a viewer can't invite an editor), or only owners and admins can invite and change roles at all. Write the rule down and test it: a low-level user tries to invite a new account with full rights, and fails.

### 6c. Audit log for access changes

Record who did what, when, and whether it was allowed, for logins, role changes, invites, deletes and admin actions. Store it where normal app code can only add, not edit or delete. Only a few trusted people can read it, ideally not the same person whose admin actions it records (separation of duties).

### 6d. Share links (links that are the key)

"Anyone with the link can view" is a different model: the link itself carries the permission (a capability). Password reset links and invite links work the same way. If the app has them:
- The token in the link is long and random (see `check-my-login`), works for **one** record and one level of access (view, or edit), and has an expiry. Give short lives to powerful links (an "edit for 10 minutes" link) and longer lives to view-only ones.
- Links leak through server logs, browser history and the `Referer` header. Send `Referrer-Policy: no-referrer` (or `strict-origin`) on those pages, keep the token out of analytics, and let the owner revoke a link.
- A link can only give out the same or less access than the link or role it came from, never more.
- For private sharing, tie the link to the invited person's account: the link plus their login are both needed. That also stops a stolen link from working.
- Someone without access who opens a link gets "ask for access", not the content.
- Hide login tokens from links: an OAuth access token never goes in a URL.

### 7. One test per rule

For each rule, a test that the allowed user can and the wrong user can't. The must-have: **two-user test** (user A can't read, edit or delete user B's record, by changing the id). Cross-reference each test to its rule in the plan. `test-first` or the `test-writer` agent can write them.

### 8. Save it

Save as `docs/permissions.md` (or where the project keeps docs). Reviewers check new code against it; `security-check` and the `security-guard` agent use it as the expected behavior. Update the plan in the same pull request whenever a role or rule changes.

## Common mistakes

- **Checking only in the UI.**
- **Checking the role but not the record** ("is a member" but not "is a member of *this* team").
- **Taking user or company id from the request body** instead of the session.
- **Mixing trusted and untrusted data** (copying request fields into the session or a "user" object).
- **Letting users change their own role** through a profile update that accepts any field.
- **Trusting the role written in a login token.** It's as old as the token. After someone is demoted or removed, look the role up fresh for anything that matters.
- **New lists and activity open to all.** "Who's online", activity feeds and member lists give things away. Start them private.
- **Using on/off feature switches as permissions.** Switches get cleaned up; permissions must stay.
- **Anyone who can invite can invite with any role** (privilege escalation through the invite form).
- **Logging only successful actions**, so attacks that were refused leave no trace.
- **No plan, just scattered if-checks.**
- **Giving permissions to single users** instead of roles, until nobody can say who has access.
- **Defaulting to "allowed"** when no rule matches.
- **Share links that never expire** or can be turned into more access than the sharer had.

## Stays human

- Which roles the business needs and what each may do.
- Who gets admin, and who can grant it.

## Next step

- Build the tables with matching RLS → `add-a-table`.
- Accounts to hang the rules on → `add-login`. Rules in the database → `add-a-table`.
- Logins and sessions → `add-login`, then `check-my-login`.
- Threat model the feature → `what-could-go-wrong`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
