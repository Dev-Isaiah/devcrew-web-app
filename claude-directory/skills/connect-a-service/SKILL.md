---
name: connect-a-service
description: 'Connect an outside service so its bad day isn''t yours. Say "connect to an API", "what if the API is down". Use automatically before adding any third-party SDK or API, or before handling webhooks. Start this skill first when a request matches.'
---

# Connect a service

Project rules win, including existing wrappers. First follow `../ask-the-crew/references/plain-talk.md` and read the project state. Check rate limits and their effects, webhook signing and SDK timeouts in current provider docs.

Copy the steps as a checklist and tick them off.

1. **Outage level.** Prove it by blocking the service on a test copy and using the app. Can't work without it (payment): clear message, save the attempt, alert the owner. Works with less (maps): hide or simplify it. Can wait (welcome email, analytics): queue it. Move services down a level if possible. A backup must not share the service or cloud.
2. **Timeouts** on every call, to connect and to answer: often 2 to 10 seconds, longer for AI with visible progress. One hung call can freeze the app. Limit database pool and lock waits too.
3. **Retries.** Only timeouts, 429 and 5xx, in one layer (3 layers of 3 is 27 calls). Wait longer each time, add randomness, stop after a few. Repeat charges and sends only with an idempotency key. Answer the user now (done, failed or "we're on it"); retry by queue or job. If failures continue, a library circuit breaker pauses calls, then tries one. Log every open and close.
4. **What users see.** Check required services first; say if a breaker is open. Fail fast, no endless spinner: "Payments are having trouble. Your cart is saved; try again in a minute." Separate "service down" from "bad input", and "couldn't check" from "doesn't exist". Wording: `fix-error-messages`.
5. **Webhooks.** Verify every signature, reject unsigned. Save event IDs, skip repeats. Answer fast, work in the background. Don't trust order; look up current state. Sync daily for missed events.
6. **Safety and exit.** Keys in server env vars, never front-end code; separate test and live. Check each response's status, content type, schema and size before using it. Fetch lists a page at a time, never unlimited. Log failures by service, no personal data; alert on spikes (`set-up-alarms`). Off switch that needs no release. User-typed addresses: `https` only, no private or local ones, recheck redirects, or strangers can reach your network. One wrapper file for calls, timeouts and errors. Before signing up, check data export, past breaches and disclosure speed. AI connectors (MCP): check the maker, give least access. On a test copy, fake a service that hangs, is slow, returns garbage or HTML, or refuses to connect: the app stays up and shows the planned message.

**Save** `docs/connections/<service>.md`: use, outage level, date; calls with timeouts; retry errors, tries, waits; idempotency key; breaker failures, seconds; message when down; queue or job; webhook signature, event IDs, background work, daily sync; test/live key names (no values); rate limits; logs, alert; wrapper file; exit provider, effort.

**They decide:** provider, paid plan, turning on live keys, and open breaker behaviour (last good answer, or accept and check later).

**Next:** `test-first`, `security-check`, `what-will-it-cost`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
