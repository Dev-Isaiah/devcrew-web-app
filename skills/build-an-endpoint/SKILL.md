---
name: build-an-endpoint
description: 'Build one safe server route or action. Say "add an API", "make an endpoint", "save this to the database". Use automatically when adding or changing a route, API, server action, edge or serverless function, or webhook receiver.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: backend-engineer
  level: intermediate
---

# Build an endpoint

> **In plain English:** An endpoint is a service window at your server. Every request gets the same four questions, in the same order, before anything happens: who are you, are you allowed, does this request make sense, and then here's your answer. Skip one and strangers walk off with other people's things.
>
> **Use it when:** you add or change anything on the server that the app calls.
> **You get:** the endpoint, tests for the four ways it can go wrong, and its line in the API list.
> **Usually takes:** 30 minutes to 2 hours.
> **Phase:** Build

**Project rules win.** Follow the project's API style, error format and folder layout (`plan-the-api`, `organize-the-code`).

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**Look up current APIs.** Check the framework's current docs (Context7) before writing code.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Workflow

```
Endpoint progress:
- [ ] 1 Matched to the API list (or added to it)
- [ ] 2 Who: logged in?
- [ ] 3 Allowed: owns it / has the role?
- [ ] 4 Input checked against a schema
- [ ] 5 Did the work (one transaction if several writes)
- [ ] 6 Clear result or plain error
- [ ] 7 Limits and logging
- [ ] 8 Tests
```

### 1. Start from the API list

Find this endpoint in the list from `plan-the-api`. Not there? Add it: name, who may call it, what goes in, what comes out. Name it after what the user wants done (`POST /orders`), not after your tables. Return only fields the app needs. Why: auto-generated "table as API" endpoints leak private columns and break whenever the table changes.

### 2 to 4. The guard steps, always in this order

```
1. Who?      No valid session  → 401, stop.
2. Allowed?  Not the owner / wrong role → 403 (or 404 to hide that it exists), stop.
3. Valid?    Input fails the schema → 400 with which field and why, stop.
4. Work.
```

- Take the user ID from the session, never from the request body or URL. Why: anyone can type a different ID.
- Check ownership on the record itself, every time (`WHERE id = ? AND owner_id = <session user>`).
- Validate with the same schema the form uses (`build-a-form`). Ignore fields you didn't ask for. Why: an extra `role: "admin"` field shouldn't stick.
- Report **all** the problems in one answer, not one per try. Copy only the fields you named into the record, never the whole request.
- Prices, totals and permissions are worked out on the server.

### 5. Do the work

- Several writes that must all happen or none: one database transaction.
- Calls to outside services: timeouts and retries per `connect-a-service`.
- Slow work (emails, image resizing, AI calls over a few seconds): hand it to a background job (the host's own queue or scheduler) and return right away.
- Requests that may arrive twice (payments, webhooks): idempotency key, so the repeat does nothing.
  For forms: the browser makes the request id **when the form opens**, and it's saved under a "no duplicates" rule in the same step as the record. Then double clicks, reloads and retries all end as one.

### 6. Results and errors

| Situation | Status | Body |
|---|---|---|
| Worked | 200 / 201 | The result |
| Not logged in | 401 | "Please log in" |
| Not allowed | 403 or 404 | No details |
| Bad input | 400 / 422 | Which field and how to fix it |
| Too many requests | 429 | When to try again |
| Your bug or outside service down | 500 / 503 | "Something went wrong" plus a reference ID; details only in the log |
| Accepted, will finish later | 202 | What happens next and where to check |

Keep "the system is down" (5xx) clearly separate from "the input was wrong" (4xx). If a bad input returns 500, the calling app may think you're down and stop calling (its circuit breaker trips).

Never send stack traces, SQL or internal error text to the app. Why: they show attackers how your system works.

### 7. Limits and logs

- Rate limit anything that sends email or SMS, costs money, logs in, or is open without login.
- List endpoints have a maximum page size. Every database query that can return more than one row has a `LIMIT`, including "all orders for this customer": your best customers have the most rows, and a list that's tiny in testing can be millions after a year. Return the page plus a rough total or a "next" link.
- Test with realistic amounts of data, not five rows.
- Fail fast: check cheap things first (input, required services up) before opening database connections or doing heavy work.
- When the server is overloaded, answer quickly with 503 (or 429 per caller) instead of getting slower and slower; slow answers make people hit reload and make it worse. Most hosts (Vercel, Supabase and the like) do some of this for you; check what yours does before building it.
- Log: endpoint, user ID, result, time taken, reference ID. Never passwords, tokens or full card numbers.

### 8. Tests

At least: logged out gets 401; user B gets 403/404 on user A's record; bad input gets 400 with the field named; good input works; a repeated request (if idempotent) changes nothing the second time.

## Common mistakes

- **Trusting the user ID in the request.**
- **Checking "logged in" but not "owns this".**
- **Validating only in the browser.**
- **Leaking error details.**
- **Saying "error" inside a 200.** Alarms, retries and callers all think it worked.
- **Something about one person in a variable at the top of the file.** The next visitor on the same running copy may get it. Keep it inside the request.
- **Letting a private answer be saved on the way.** Send `Cache-Control: no-store` on anything personal, errors too.
- **Doing slow work while the user waits.**
- **A list or query with no limit.** Fine in testing, an outage a year later.

## Stays human

- Deciding who may call it (roles and rules), when the ticket doesn't say.

## Next step

- Review → `review-my-code` and `security-check`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
