---
name: stop-bots-and-spam
description: 'Block bots, spam and abuse. Say "bots are signing up", "stop spam", "rate limit". Use before launch, when fake sign-ups or spam arrive, or when an AI or SMS feature runs up a bill.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: cloud-security-engineer
  level: intermediate
---

# Stop bots and spam

> **In plain English:** A bouncer and a speed limit. Real people get waved through; scripts that try a thousand times a minute get slowed, challenged or turned away, before they fill your database with junk or your bill with charges.
>
> **Use it when:** before launch, or as soon as fake sign-ups, spam or odd traffic show up.
> **You get:** a door list (`references/door-list.md`) with a guard on each, and the code or host settings to add them.
> **Usually takes:** 1 to 3 hours.
> **Phase:** Build, before Ship (Lock 2)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Don't add a package, service or paid tool without asking. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Workflow

Copy this checklist into the response and tick it off:

```
Stop bots progress:
- [ ] 1. List the open doors
- [ ] 2. Rate limits
- [ ] 3. Bot check where people sign up or reset
- [ ] 4. Cheap extras: honeypot, email check, limits on size
- [ ] 5. Webhooks only from the real sender
- [ ] 6. Host firewall for floods
- [ ] 7. Watch it and tune
```

### 1. Open doors

Anything that can be called without a login, or that costs money per call: sign-up, login, password reset, magic link, contact and waitlist forms, comments, search, AI endpoints, SMS and email sending, file uploads, public APIs, webhooks. Fill `references/door-list.md`, most expensive or most abusable first.

### 2. Rate limits

- Per IP **and** per account (or per email for login and reset). IPs are shared (offices, phones), and botnets use many, so neither alone is enough.
- Growing delays beat hard lockouts for login (lockouts let attackers lock real users out).
- Tight limits on anything that sends email or SMS or calls an AI model; that's where bills come from.
- Where to put it: the login provider's settings (Supabase Auth has rate limits), the host's firewall rate-limit rules, or a shared store (Redis-style) for app-level limits. In-memory counters don't work on serverless, where each request may hit a new instance. Ask before adding a service.
- Return `429 Too Many Requests` with a friendly message and a `Retry-After` header (seconds to wait).
- Check the limit **first**, before login checks, database calls or AI calls, so refused requests cost almost nothing. Never let a logged-out visitor trigger heavy work.
- Limit at the edge (host firewall) **and** in the app, so one failing layer isn't the end (defense in depth).
- Set the limit below what the app can really handle, and check it can handle that.

### 3. Bot check

On sign-up, password reset, contact forms and after a few failed logins. Options: Cloudflare Turnstile, Vercel BotID, hCaptcha, Google reCAPTCHA. **Always verify the token on the server**; a check only in the browser is decoration. For Turnstile that means calling Cloudflare's Siteverify API from your server; each token lasts 5 minutes and works once, so a reused token is rejected (checked live 2026-12-14). Keep the secret key server-side (`hide-my-keys`). Pick one with an accessible option, and know it only raises the bar: solving farms exist.

### 4. Cheap extras

- **Honeypot:** a hidden form field real people never fill; drop submissions that fill it.
- **Email verification** before the account can do anything costly.
- **Let limits grow with trust.** A one-hour-old account may invite 3 people or post 5 times; a one-month-old one can do more.
- **A report button has bad users too.** Count a report from someone who's usually right more than one from someone who reports everybody.
- **Size limits** on every input, request body and upload; check file type on the server, not the file name.
- **Login required** for expensive features (AI, exports).
- **Heavy requests:** page long lists, cap search and export sizes, and time out slow queries, so one "power user" (or fake one) can't slow everyone.
- **Regex on user input:** avoid nested repeats like `(a+)+`; crafted input can freeze them (ReDoS). Prefer simple checks or a length limit first.
- **Uploads that get processed** (images, video, PDFs): size limits before processing and a time limit on the processing.

### 5. Webhooks

Verify the sender's signature (Stripe, GitHub, Supabase and others sign their webhooks) using the raw request body and the signing secret, and reject old timestamps. Without this, anyone can post a fake "payment succeeded".

### 6. Floods (DDoS)

Big floods are stopped at the host or CDN, not in your code. Turn on the host's firewall (Vercel Firewall, Cloudflare WAF and similar; on Vercel, DDoS protection and Attack Mode are on every plan, but Hobby allows only 3 custom rules and 10 IP blocks versus 40 each on Pro, checked live 2026-12-14), learn where its "under attack" or challenge mode switch is, and set spend limits so a flood can't drain the account. Auto-scaling can be turned against you: bursts that keep scaling servers up and down run up the bill, so cap the maximum. A flood can also be cover for another attack, so look around after one (`watch-for-attacks`).

### 7. Watch and tune

Alert on spikes in sign-ups, failed logins, 429s and AI usage. Check that real users aren't being blocked: too strict is also broken.

## Common mistakes

- **CAPTCHA checked only in the browser.**
- **Rate limits kept in memory on serverless.**
- **Unlimited AI or SMS endpoints.**
- **Webhooks without signature checks.**
- **Blocking whole countries** without checking who your users are.
- **A block anyone can trigger for someone else.** If five wrong passwords lock an account, a stranger can lock out all your customers. The same goes for automatic blocking of addresses: slow down first, and give it a ceiling and an alert.
- **No limit for paying customers.** One busy customer can slow everyone. Each one gets a ceiling, with a warning before it and a stop after it.

## Stays human

- How strict to be versus how much friction real users accept.
- Paying for a bot-protection or firewall plan.

## Next step

- Login-specific checks → `check-my-login`.
- AI cost and abuse → `guard-my-ai`.
- Alerts → `watch-for-attacks`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
