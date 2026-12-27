---
name: set-up-alarms
description: 'Know it broke before your users do. Say "set up alerts", "how do we know if it''s down". Use automatically before the first real users or a launch. Start this skill first when a request matches.'
---

# Set up alarms

Project rules win. First read `../ask-the-crew/references/plain-talk.md` and the project state.

Run before real users, after adding anything that can break, or when users found a problem first. Copy the steps as a checklist and tick them off. Ask before adding any service, package or paid plan.

1. **List what matters:** 3 to 5 key journeys (sign up, log in, main task, pay), what "broken" looks like, what would notice. Add jobs, webhooks, imports and email: alert when they don't report success.
2. **Error tracking** (e.g. Sentry) in browser, server and Next.js edge. Scrub data; turn off unneeded user details. Upload source maps (token in env or CI secrets), tag releases, separate production. Send a test error from a real button, not the console; see it in the dashboard.
3. **Uptime check** from a different host, every 1 to 5 minutes, several regions. Check the home page (cache can hide a dead database) and a health route with one cheap database read and no versions, keys or error details.
   - Match a word shown only when the page works; an error page can return 200.
   - Retry a failure at once from a second location; count it only if both fail.
   - One check signs in as a test user and sees the right name within seconds.
   - Watch certificate and domain expiry (`connect-my-domain`).
4. **Logs:** structured, searchable by request ID (add if missing), user ID and time. Only warnings, errors and key business events. Keep over a week and check on-call and backup can both open them.
5. **A few alerts** (below), in code where possible.
6. **People:** who is on call when, backup, vacation swaps (change routing, then back), a response time they can keep.
7. **Test-fire every alert:** test error, failing URL, low threshold on a test project. Never break production. Confirm the right phone and the backup's buzzed, restore the threshold, record the date. Repeat quarterly (`checkup`).
8. **Save:** fill in `references/monitoring-setup-checklist.md` as `docs/monitoring.md` or with the ops docs.

## Never log

Passwords, session IDs, tokens, API or encryption keys, connection strings, card or bank data, government IDs, health data, full login or payment bodies. Same for error reports and analytics (widely read). Mask emails, names and phones unless needed; log `user_id=123`. Search existing logs for keys and emails: rotate any secret found, clean up, tell the user (`its-broken` if it may have leaked).

## First alerts

Urgent:
- Site or health route down: 2 to 3 failed checks in a row.
- Key journey errors: over about 2% for 5 minutes (tune to traffic).
- Payments failing: several in a row, or well above normal.
- New error type on a key journey: first time (elsewhere, not urgent).

By impact: a job with no success in its window. Not urgent: a limit (database, quota, spend) at 80%.

With more traffic, add saturation and latency (slowest 5%, failures separately). Also alert on absence (no usual orders), "succeeded but wrong" and broken invariants (paid orders equal payments). AI apps: repeated steps and token jumps.

## Alert rules

- Alert on what users feel, not causes like CPU.
- Urgent means actionable, important, now: push or SMS to a named person, not chat (it gets muted). The rest goes to chat, email or a ticket, never an unowned inbox. If nobody must act, use a dashboard or digest.
- Use a duration or count, not a blip. Group related alerts. Say what's wrong and link to what to do (`its-broken`).
- Try limits on last month's data first. Set slow thresholds from your median and usual drift, not the average, or from an Apdex drop.
- New alarms spend a week as quiet email. Promote only if earned, in the morning.
- Monthly (`checkup`): review how many were real, what was missed, how fast each fired and stopped. Fix or delete noisy ones; they hide real ones.
- Low traffic: alert after 2 or 3 failures in 30 minutes, not a percentage. Or script a check every minute, group routes, add client retries with backoff, lengthen the window or lower the target.

**With reliability goals,** alert on burn rate in the hosted tool. Start for 99.9% over 30 days; both windows must be over:
- Page: 14.4x over 1 h and 5 min (2% of budget), or 6x over 6 h and 30 min (5%).
- Ticket: 1x over 3 days and 6 h (10%).

**Theirs to decide:** on-call and response time, personal data in logs, a public status page (worth it with paying or many users; host it separately), who updates it and its wording.

**Next:** alert fires: `its-broken`, `tell-users-its-down`. Releasing: `ship-it` (who watches, how long).

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
