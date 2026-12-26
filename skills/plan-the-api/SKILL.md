---
name: plan-the-api
description: 'Plan how your app talks to its server. Say "what endpoints do I need", "design my API". Use automatically before building a backend, adding endpoints, or opening an API to others.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: cloud-solution-architect
  level: basic
---

# Plan the API

> **In plain English:** An API is the menu and the order window between your app and your server. Customers order from the menu ("one large coffee"), not by walking into the kitchen and grabbing ingredients. Plan the menu from what customers want, and once it's printed, don't remove dishes people still order.
>
> **Use it when:** before building server code, or letting another site or app use yours.
> **You get:** an API plan table, sample requests, and a list of risks.
> **Usually takes:** 30 to 90 minutes.
> **Phase:** Plan, Build

**Project rules win.** If the project has an API style guide, naming rules or an OpenAPI file, follow it and add to it.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`). Read the screen plan (`plan-screens`) and diagrams (`draw-the-app`) if they exist.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**Check, don't recall.** For framework-specific route or server function syntax, look up the current docs first.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Workflow

```
API plan progress:
- [ ] 1 Wrote the API profile from what each screen needs (outcomes, not tables)
- [ ] 2 Grouped them into resources and walked one real task through
- [ ] 3 Picked the style
- [ ] 4 Filled the plan: inputs, outputs, errors, who may call
- [ ] 5 Planned for change (versions, old app installs)
- [ ] 6 Checked for table leaks and protection gaps
```

### 1. Start from what people want done (the API profile)

Walk each screen or user task: "see my orders", "place an order", "cancel an order". Each step becomes one operation. Don't start from the database tables. For each API, write a short profile (a table or doc is enough; skip OpenAPI until step 4):
- Name, one-line purpose, and who it is for: **internal** (only your app), **partner** (named outside companies) or **public**.
- Operations named verb + thing in one style (`listOrders`, `placeOrder`, `cancelOrder`).
- Who may run each one.
- **Events** each one causes, named in the past tense (`OrderPlaced`, `OrderCancelled`). Some have none. These feed emails, analytics and other systems later.
- For each: the main inputs and outputs (no types yet), whether the answer comes right away or later, and how safe it is to repeat:

| Safety | Meaning | Usual method |
|---|---|---|
| Safe | Changes nothing | GET |
| Idempotent | Changes things, but repeating it gives the same result | PUT, DELETE |
| Unsafe | Repeating it may do it twice | POST, PATCH (needs an idempotency key if it costs money or sends messages) |

Park open questions in a "parking lot" list instead of stalling. Before building any API, ask: does a service already do this (payments, email, search)? Reuse beats building (`connect-a-service`).

### 2. Group into resources

Group operations around the things they act on, named in the area's own words (see `organize-the-code`): orders, products, profile. List only the fields each operation truly needs. Then mark how resources relate:
- **Independent:** stands alone (books, authors), may point to others.
- **Dependent:** can't exist without a parent (rare; don't confuse with "points to").
- **Associative:** the link itself has details. A book in a cart has a quantity and price, so it becomes its own resource, **cart item**, and `addBookToCart` becomes `addItemToCart`.

If the resources end up matching your tables one to one, fine, but get there from the tasks, not from the schema.

**Check it:** walk one real task end to end as a numbered list of calls ("open cart → add item → checkout → pay"). A missing step means a missing operation.

### 3. Pick the style

| Style | Good for | Watch out |
|---|---|---|
| REST (URLs + GET/POST/PATCH/DELETE) | Default, and anything outside apps or old installs call. Works everywhere, easy to cache, debug and protect per URL | Chatty if resources are too small |
| Framework server functions / RPC | Web app and server in one codebase, you own both sides | Tightly coupled: renaming or reordering breaks callers, so they're replaced, not changed. Not for public or installed-app use |
| GraphQL | Many screens needing very different shapes of the same data | One URL for everything makes caching, per-URL access rules and rate limits harder. Read-only operations become queries, the rest mutations |
| Events or webhooks | Telling other systems something happened | Sign each message, retry with waits, and make it safe to receive twice (`connect-a-service`) |

There's no perfect style, and mixing is fine (REST for outside callers, server functions inside the web app).

### 4. Fill the plan

For each call (template: `references/api-plan-template.md`):
- **Path:** lowercase, hyphens, plural collections (`/orders`, `/orders/{id}`). Nest only true dependents, and only one level; every extra level forces the caller to carry parent IDs.
- **Method from the verb:**

| Verb in the task | Call |
|---|---|
| list, search, view all | `GET /books` |
| show, view one | `GET /books/{id}` |
| create, add | `POST /books` |
| replace | `PUT /carts/{id}` |
| update some fields | `PATCH /carts/{id}` |
| delete one / clear all | `DELETE /carts/{id}/items/{itemId}` / `DELETE /carts/{id}/items` |
| search with private terms | `POST /books/search` (keeps them out of URLs and logs) |
| anything else (submit, approve, cancel) | `POST /orders/{id}/cancel` |

- **Steps beyond create/edit/delete** (draft → submitted → approved) get their own action calls like above. Each one can have its own access rule, and the app doesn't have to re-implement the state rules.
- **Inputs**, checked on the server. Never trust the app. Create and update calls get their own input shape that leaves out read-only fields (id, owner, totals).
- **Output:** only the fields the screen needs. List calls can return a short summary per item.
- **Errors:** one consistent shape everywhere, with a plain message and a code (`{ "error": { "code": "order_not_found", "message": "..." } }`). Use standard statuses only, never invented ones (proxies and tools between you and the app rely on them): 200 OK, 201 created, 202 accepted for later, 204 done with no body, 400 bad input, 401 not signed in, 403 not allowed, 404 not found, 409 conflict, 429 too many, 500 our fault. List at least one success and the expected errors per call.
- **Who may call it, and whose data it returns.** Every call checks this on the server. For "my" data, `GET /me` beats `GET /users/{id}`: the caller can't ask for someone else's ID.
- **Lists:** always paged (`?limit=20&cursor=...`), with a maximum. Returning `next` links lets the app just follow them until there are none.
- **Two people editing the same thing:** send a version (or `ETag`) with it, and refuse a save made on an old version with `412`, instead of quietly overwriting.
- **Slow work** (imports, exports, video): answer `202 Accepted` with a `Location` to a job (`/import-jobs/7937`) the app can check for status and percent done.
- **Several steps that must all succeed** (hold 4 seats together): make one resource for the whole thing (`POST /reservations` with all seat IDs) instead of 4 calls the app can't roll back.
- Avoid many tiny create/edit/delete calls per table; the app ends up stitching transactions it can't undo.

Once the table is done, write it as an OpenAPI file (or the framework's equivalent), give each operation an `operationId` matching the profile name, walk the step 2 task again against it, and share it (or a mock) with whoever builds the screens before coding.

### 5. Plan for change

APIs are forever once someone depends on them. Open tabs keep running your old code after a release, and other people's code may call you for years.

| Usually safe | Breaking |
|---|---|
| New call | Renaming or removing a field, path or call |
| New optional input, or new required input with a default | Changing a field from one value to a list (one email → many emails) |
| New output field (apps should ignore unknown fields) | Changing the method or status codes of a call |
| New allowed value in a list of options (only if old apps handle unknown values; check) | Changing what a field means |
**A simple way to remember it:** you may *ask for less*, *accept more* and *give back more*. Asking for more, accepting less, giving back less or needing a new permission breaks someone. A stricter check on an old field counts as breaking.

**What the live API accepts is the promise, whatever the docs say.** Sooner or later someone depends on the order of a list or the words of an error. So be strict on day one; you can loosen later, but not tighten.

- For a breaking change, first try adding the new thing beside the old one (the server accepts both shapes), keep both until old app versions are gone, then remove it.
- Put a version in the path (`/v1/`) or header when outside apps or installed apps call it. Major number only: `/v1.2/` turns every small addition into a code change for callers. Small internal improvements are invisible revisions, not new versions.
- A new major version is a second product to run and support, maybe for years. Don't cut one just to fix a name you dislike.
- Have the app send its version, so the server can tell old installs to update when truly needed.
- Label each call's promise: **experimental** (may vanish), **prerelease** (will stay, may still change), **supported** (no breaking changes), **deprecated** (still works, leaving), **retired**.
- **Retiring a call:** write the policy first (minimum notice, a migration path). Announce in several places (email, in-app banner, docs, changelog), mark it `deprecated: true` in OpenAPI, and send the `Deprecation` and `Sunset` response headers so callers' tools can warn them.

### 6. Check for leaks and protection

- **Your API is not your tables.** Auto-generated table APIs (common in hosted backends) leak private columns, break when a table changes, and make the app stitch data together with many calls. If the app talks to the database directly, make sure row-level rules block every other user's rows and private columns, or put views or server functions in front.
- **Hidden is not secret.** People open the browser's tools and find undocumented calls. Protect every call as if it were public. Hiding something in the app's screen is not protection: if the API returns it (exact location, another user's email), it's exposed.
- **Never return secrets in responses**, such as a password-reset token. It must only ever go by email.
- No secrets in the app. Anything shipped to a browser can be read.
- Sign-in through a real provider, not your own code. Tokens go in the `Authorization` header, never in the URL (URLs end up in logs). Token contents (JWTs) are readable by the app: no secrets or internal flags in them.
- Check access per call (scopes) and per record (is this order theirs?).
- Rate limits on every call, tighter on sign-in, signup and anything that costs money; page limits that stop someone scraping your whole catalog.
- Lock down which sites may call the API (CORS) and protect cookie sign-ins from forged requests (CSRF).
- Run `security-check` on the finished routes.

## Common mistakes

- **One call per table.** Screens end up making 10 calls to show one page.
- **Different error shapes per call.** The app can't handle errors in one place.
- **Breaking open tabs.** A renamed field causes errors for everyone who hasn't refreshed.
- **Trusting the client.** Prices, roles and user IDs come from the server, never the request body.
- **Designing from the database schema.** The API then changes every time a table does.
- **Building your own sign-in or gateway.** Security keeps moving; use a provider and your host's built-in protections.
- **A new version for every annoyance.** Each one is another product to run, and callers may leave rather than migrate.

## Stays human

- Any breaking change to a public or installed-app API, and when old versions get cut off.

## Next step

- Outside services the API depends on → `connect-a-service`. Data rules behind it → `check-database`. Security → `security-check`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
