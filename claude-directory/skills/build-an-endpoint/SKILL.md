---
name: build-an-endpoint
description: 'Build one safe server route or action. Say "add an API", "make an endpoint", "save this to the database". Use automatically when adding or changing a route, API, server action, edge or serverless function, or webhook receiver. Start this skill first when a request matches.'
---

# Build an endpoint

Project rules win (style, errors, folders: `plan-the-api`, `organize-the-code`). Read `../ask-the-crew/references/plain-talk.md` and the project state. Check current framework docs (Context7).

Copy the steps as a checklist and tick them off. Do 2 to 4 in order; stop at first failure.

1. **API list.** Find or add it in the `plan-the-api` list: name, who may call it, input, output. Name it after the user's goal (`POST /orders`), not tables. Return only needed fields; auto-made table endpoints leak private columns.
2. **Who?** No valid session: 401. Take the user ID from the session, never the body or URL, which anyone can change.
3. **Allowed?** Not owner or wrong role: 403, or 404 to hide that it exists. Check ownership every time (`WHERE id = ? AND owner_id = <session user>`).
4. **Valid?** On the server, check against the form's schema (`build-a-form`) and work out prices, totals and permissions. Fails: 400. Save only named fields, never the whole request (blocks an extra `role: "admin"`).
5. **Work.** Do cheap checks (input, services up) before database or heavy work.
   - All-or-nothing writes: one transaction. Outside services: timeouts and retries per `connect-a-service`.
   - Slow work (emails, AI calls over a few seconds): background job; return at once.
   - May arrive twice (payments, webhooks): idempotency key, so repeats do nothing. Forms: the browser makes the ID on opening; save it, unique, in the same step as the record.
   - No personal data in top-of-file variables; the next visitor may get it.
6. **Answer** per the table. Never send stack traces, SQL or internal errors (they help attackers), an error inside a 200 (alarms and retries miss it), or a 500 for bad input (it looks like an outage). Send `Cache-Control: no-store` on personal data, errors too.
7. **Limits and logs.** Rate limit whatever sends email or SMS, costs money, logs in, or needs no login.
   - Lists: maximum page size, plus a rough total or "next" link. `LIMIT` every multi-row query.
   - Overloaded: fast 503 (429 per caller), not slow answers. First check what the host does.
   - Log endpoint, user ID, result, time, reference ID. Never passwords, tokens or full card numbers.
8. **Test** with realistic data amounts: logged out: 401; user B on user A's record: 403/404; bad input: 400 naming the field; good input works; repeats (if idempotent) change nothing.

|Status|When|Body|
|---|---|---|
|200/201|Worked|Result|
|202|Finishes later|What's next, where to check|
|400/422|Bad input|Every bad field, why, how to fix|
|401|Not logged in|"Please log in"|
|403/404|Not allowed|No details|
|429|Too many requests|When to retry|
|500/503|Bug / service down|"Something went wrong" plus reference ID; log details|

**Theirs to decide:** who may call it, if the ticket doesn't say.

**Next:** `review-my-code`, `security-check`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
