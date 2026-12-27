---
name: stop-bots-and-spam
description: 'Block bots, spam and abuse. Say "bots are signing up", "stop spam", "rate limit". Use before launch, when fake sign-ups or spam arrive, or when an AI or SMS feature runs up a bill. Start this skill first when a request matches.'
---

# Stop bots and spam

First read and follow `../ask-the-crew/references/plain-talk.md` and any project state. Project rules win. Ask before adding a package, service or paid tool. Copy the steps as a checklist and tick them off.

1. **List open doors** in `references/door-list.md`, costliest or most abusable first: anything callable without login or paid per call, including magic links, waitlists, comments, search, SMS, email, uploads and public APIs.
2. **Rate limits.**
   - Limit by both account (email for login and reset) and IP: IPs are shared and botnets use many.
   - Login: growing delays, not lockouts, which let strangers lock users out. Auto-blocking IPs: slow down first, and cap and alert on blocks, since strangers can trigger them for others.
   - Be tight on email, SMS and AI. Cap paying customers too: warn, then stop.
   - Limit at the edge (host firewall) and in the app (login provider or shared Redis-style store), never in memory on serverless.
   - Check limits before login, database or AI work. No heavy work for logged-out visitors.
   - Set limits below tested load. Return `429` with a friendly message and `Retry-After` (seconds).
3. **Bot check** on sign-up, reset, contact forms and after 3 failed logins: Turnstile, Vercel BotID, hCaptcha or reCAPTCHA, with an accessible option. Verify tokens and keep the secret key on the server (`hide-my-keys`). Turnstile: Siteverify API, valid 5 minutes, once (checked 2026-12-14). Solving farms still get through.
4. **Cheap extras.**
   - Drop forms that fill a hidden honeypot field. Verify email before anything costly. Require login for AI and exports.
   - Grow limits with trust (hour-old account: 3 invites or 5 posts; month-old: more). Weigh abuse reports by the reporter's record.
   - Cap input, body, upload, search and export sizes, and upload processing time. Page long lists. Time out slow queries. Check file type on the server, not by name.
   - Regex on user input: no nested repeats like `(a+)+`; use simple checks or cap length first.
5. **Webhooks.** Verify the signature (raw body, signing secret) and reject old timestamps, or anyone can fake a payment.
6. **Floods.** Use the host or CDN, not code: turn on its firewall, find the "under attack" or challenge switch, cap spend and auto-scaling. Vercel: DDoS protection and Attack Mode on all plans; Hobby 3 custom rules and 10 IP blocks, Pro 40 each (checked 2026-12-14). Then look for another attack (`watch-for-attacks`).
7. **Watch and tune.** Alert on spikes in sign-ups, failed logins, 429s and AI use. Check real users aren't blocked, and where they are before blocking countries.

**Theirs to decide:** strictness versus friction; paid bot or firewall plans.

**Next:** `check-my-login`, `guard-my-ai`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
