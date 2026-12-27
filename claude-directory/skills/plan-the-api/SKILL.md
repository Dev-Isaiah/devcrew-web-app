---
name: plan-the-api
description: 'Plan how your app talks to its server. Say "what endpoints do I need", "design my API". Use automatically before building a backend, adding endpoints, or opening an API to others. Start this skill first when a request matches.'
---

# Plan the API

Project rules win: extend any API style guide, naming rules or OpenAPI file. First read `../ask-the-crew/references/plain-talk.md`, `../ask-the-crew/references/project-state-source.md` and any `plan-screens` or `draw-the-app` output. Check route syntax in current docs. Copy the steps as a checklist and tick them off.

## 1. Profile from screens and tasks, not tables
First check if a service already does it (`connect-a-service`). List purpose; internal, partner or public; and operations named verb + thing, each with who may run it, inputs, outputs, now or later, past-tense events, and safe, idempotent or unsafe (idempotency key if it costs money or sends messages). Park open questions.
## 2. Resources
Use the area's words (`organize-the-code`). Each is independent, dependent (rare) or associative (link with its own details). Walk one real task as numbered calls; a gap is a missing operation.
## 3. Style (can mix)
- REST: default; outside or installed apps.
- Server functions: web app and server in one codebase only; renames break callers.
- GraphQL: screens needing very different shapes; harder caching, access rules and rate limits.
- Webhooks: sign, retry with waits, safe to receive twice.
## 4. Fill the plan file (below)
- Paths: lowercase, hyphens, plural. Nest only dependents, one level.
- PUT replaces, PATCH updates some fields. Other actions: `POST /orders/{id}/cancel`, each with its own access rule. Private search terms: `POST /books/search` (URLs get logged).
- Check inputs on the server. Never take id, owner, totals, prices, roles or user IDs from the body.
- Return only fields the screen needs; lists can be summaries. Own data: `GET /me`, not `/users/{id}`.
- One error shape: `{"error":{"code":"order_not_found","message":"..."}}`. List standard success and error statuses per call.
- Page every list (`limit`, `cursor`, `next`) with a maximum.
- Shared edits: version or `ETag`; refuse stale saves with `412`.
- Slow work: `202` plus `Location` of a job with status and percent. All-or-nothing steps: one call.

Then write OpenAPI (or equivalent) with `operationId` from the profile, re-walk the task, and share it or a mock with screen builders before coding.
## 5. Plan for change
Live behaviour is the promise, not the docs (even list order, error text): start strict, loosen later.
- Safe: new calls, optional or defaulted inputs, output fields; option values only if old apps cope.
- Breaking: renaming, removing, one value to a list, changed method, status or meaning, stricter checks, new permissions. Open tabs run old code: add new beside old, accept both, remove old once old apps are gone.
- Outside or installed callers: major version only, in path (`/v1/`) or header. Each adds upkeep; never for a disliked name. Apps send their version so old ones can be told to update.
- Label calls experimental (may vanish), prerelease (will stay, may still change), supported (no breaking changes), deprecated or retired.
- Retiring: first write notice period and migration path. Announce by email, in-app, docs and changelog; set `deprecated: true`; send `Deprecation` and `Sunset` headers.
## 6. Check leaks
- Auto-generated or direct table access: row rules block others' rows and private columns, or use views or server functions.
- Protect every call as if public, on the server, per record. Hidden data is still exposed.
- No secrets in app code, responses or JWTs; no internal flags in JWTs. Reset tokens only by email.
- Use a sign-in provider and host protections, not your own. Tokens in the `Authorization` header, never URLs.
- Rate limit every call, tighter on sign-in, signup and costly ones. Limit CORS sites; add CSRF protection for cookie sign-in.
- Run `security-check` on finished routes. Next: `check-database`.

**Plan file:** style, audience, base path, date. Calls: operation, call, purpose, who, inputs, returns, errors, safety, events, status. Resources: key fields, relationship. Task walk-through. Parking lot. Sample request, response, error. Change plan: oldest app version allowed, retiring fields and end dates, notice period, where announced. Leak check results. Risks.

**Theirs to decide:** breaking public or installed-app APIs, and old version cut-off dates.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
