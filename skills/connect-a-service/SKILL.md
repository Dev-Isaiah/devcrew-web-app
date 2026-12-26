---
name: connect-a-service
description: 'Connect an outside service so its bad day isn''t yours. Say "connect to an API", "what if the API is down". Use automatically before adding any third-party SDK or API, or before handling webhooks.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: cloud-solution-architect
  level: intermediate
---

# Connect a service

> **In plain English:** Every outside service your app leans on is a bridge someone else maintains. Plan for the day it's closed: put a time limit on waiting, stop driving onto it when it keeps failing, and have a detour so your users can still get somewhere.
>
> **Use it when:** adding a payment, email, AI, login or other outside service, or after one let you down.
> **You get:** a one-page connection plan per service.
> **Usually takes:** 20 to 45 minutes per service.
> **Phase:** Plan, Build

**Project rules win.** If the project already wraps outside services a certain way, follow it.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**Check, don't recall.** Look up the provider's current docs for limits, webhook signing and SDK timeouts before writing code.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Workflow

```
Connection progress:
- [ ] 1 Named the service, what depends on it, and how bad an outage is
- [ ] 2 Set a timeout on every call
- [ ] 3 Decided retries (later, not instantly) and safe repeats
- [ ] 4 Decided what users see when it is down
- [ ] 5 Webhooks: verified, recorded, handled once
- [ ] 6 Keys, limits, logs and the exit plan
```

### 1. How bad is an outage?

Every outside service will fail at some point, and usually not with a neat error. It hangs, answers very slowly, sends back an HTML error page instead of JSON, or sends something huge. These connections take down a lot of otherwise healthy apps. A slow answer is worse than no answer, because every waiting request ties up your app until it can't serve anyone.

| Level | Example | Plan |
|---|---|---|
| Can't work without it | Payment at checkout | Clear message, save the attempt, alert you |
| Works with less | Maps traffic, AI suggestions, avatars | Hide or simplify that part, keep the rest working |
| Can wait | Welcome email, analytics | Queue it and send later |
**Prove the level, don't guess it.** Block the service on a test copy and use the app. Things marked "works with less" often turn out to stop everything. Then try to move each "can't work without" one down a level.

### 2. Timeouts on every call

Never wait forever. Set a time limit on every outside call (often 2 to 10 seconds; longer for AI generation, with a visible progress state). Many SDKs have no timeout or a very long one by default. Check.

- Set both limits where the library allows: how long to wait to connect, and how long to wait for the answer.
- Database connection pools and locks need a wait limit too, or requests pile up behind them.
- Put the call, its timeout and its error handling in one wrapper (the `payments.ts` file from step 6), so it's done right once instead of in fifty places.

### 3. Retries

- Retry only failures that can pass (timeouts, 429 too many requests, 5xx). Not 4xx mistakes.
- Don't retry instantly in a loop. Wait longer each time, add a little randomness, and stop after a few tries.
- For things that can wait, put the job on a queue or a scheduled job and retry later.
- Only retry calls that are safe to repeat. For charges and sends, use the provider's idempotency key.
- Don't make the user wait through retries. Answer them now (done, failed, or "we're on it"), and do any retry later in the background. Most outages last a while, so instant retries usually fail again.
- If a service keeps failing, stop calling it for a short while (a **circuit breaker**). How it works: normally calls go through ("closed"). After too many failures in a short time, it "opens" and calls fail instantly without trying. After a pause, it lets one test call through ("half-open"); if that works, back to normal. Use a well-known library rather than writing your own. Log every open and close: it's an early warning sign. Decide with the user what happens while it's open (show the last good answer? accept the order and check stock later?), because that's a business choice.

### 4. What users see

Check what you need before starting the work: if a required service is already known to be down (its circuit breaker is open), say so right away instead of failing halfway through. Report "the service is down" differently from "you typed something wrong", so one person's bad input doesn't look like an outage.

Fail fast and say so plainly: "Payments are having trouble. Your cart is saved; try again in a minute." Use `fix-error-messages` for wording. Never show a spinner that never ends.

### 5. Webhooks

- Check the signature on every webhook. Reject unsigned ones.
- Save the event ID; ignore any ID you've already handled (providers send duplicates).
- Answer quickly, then do the slow work in the background.
- Don't trust the order events arrive in. Look up the current state if it matters.
- Plan for missed webhooks: a daily check that syncs with the provider.

### 6. Keys, limits, logs, exit

- Keys live in server environment variables, never in front-end code. Separate keys for test and live.
- Know the rate limits and what happens at them.
- Treat every response as untrusted data until checked: right status, right content type, expected shape (validate with a schema), sane size. Don't map it straight into your objects.
- Never fetch an unlimited list from a service. Ask for a page at a time.
- Log each failure with the service name (no personal data). Alert on spikes (`set-up-alarms`).
- **"I couldn't check" and "it doesn't exist" are different answers.** If the lookup fails, don't tell the person their coupon is wrong. Say you couldn't check it.
- Retry in **one** place only. Three layers that each try three times make 27 calls.
- Have an off switch you can flip without a release.
- **Your app fetches an address a user typed?** (link previews, webhooks they set up) Allow only `https`, refuse private and local addresses, and check again after every redirect. Otherwise a stranger can use your server to look inside your own network.
- Test the bad days: point the app at a fake version of the service that hangs, answers slowly, returns garbage or HTML, or refuses to connect (a mock server or tools like Toxiproxy can do this). Check the app stays up and users see the planned message. Cover the normal cases in the project's own tests.
- Wrap the service in one file of your own (`payments.ts`), so switching providers means changing one file. Note the exit cost in the plan.

Save the plan as `docs/connections/<service>.md` from `references/connection-plan-template.md`.

## Common mistakes

- **No timeout.** One slow provider ties up every request and the whole app goes down.
- **Instant retry loops.** You make the provider's bad day worse and get rate limited.
- **Trusting webhooks.** Unsigned or duplicate events cause fake orders and double emails.
- **SDK calls everywhere.** Switching providers means touching fifty files.
- **Only testing when the service works.** It will hang one day; find out now what your app does then.
- **A backup plan that leans on the same service.** Two email senders that both run on the same cloud go down together.
- **Signing up without reading how it ends.** How do you get your data out if they close or you leave? Look for past break-ins and how fast they told people.
- **Thinking an AI connector (MCP) is safe because it's a standard.** It's a plug, not a lock. Check who made it and give it the least it needs.
- **Making users wait for retries.** Answer now, retry later.

## Stays human

- Which provider to use and any paid plan. Turning on live keys.

## Next step

- Write the code test-first → `test-first`. Alerts → `set-up-alarms`. Security review → `security-check`. Cost → `what-will-it-cost`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
