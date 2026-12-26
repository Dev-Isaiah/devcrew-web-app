---
name: set-up-alarms
description: 'Know it broke before your users do. Say "set up alerts", "how do we know if it''s down". Use automatically before the first real users or a launch.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: site-reliability-engineer
  level: beginner
---

# Set up alarms

> **In plain English:** Monitoring is the smoke detectors for your app. You want one in every room that matters, wired to wake up the right person, not going off every time someone makes toast, and tested by pressing the button. Without it, the first person to notice the app is broken is an angry customer.
>
> **Use it when:** before real users arrive, after adding anything new that can break (a service, payments, a background job), or after users found a problem first.
> **You get:** a monitoring plan (`references/monitoring-setup-checklist.md`) saying what's watched, who gets alerted and how, and the date each alert was test-fired.
> **Usually takes:** 1 to 3 hours for a first setup; 15 minutes to review.
> **Phase:** Ship, Run, Maintain

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills name monitoring tools, alert channels, an on-call rota, response times or logging rules, use those. This skill fills the gaps.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## The four layers (set up in this order)

| # | Layer | Catches | Example tools |
|---|---|---|---|
| 1 | **Error tracking** | Crashes and errors in browser and server code, with the stack trace and the release that caused them. | Sentry (has a Next.js setup wizard), or your host's built-in error view. |
| 2 | **Uptime check** | The whole site or a key route not answering, from outside. Catches what error tracking can't (DNS, expired certificate, host outage). | Any external uptime service. Check the home page **and** a health route that touches the database. |
| 3 | **Searchable logs** | The story of what happened, for debugging after an alert. | Host and database logs (for example Vercel and Supabase logs), or a log service fed by a log drain. |
| 4 | **A few alerts** | Turning the above into a message to a person, only when needed. | The alert rules in the tools above, routed to phone and chat. |

Optional 5th: **a status page** once you have paying customers or many users. It cuts down "is it down?" messages during an incident.

## What to watch: the four golden signals

If you only measure four things, measure these:

| Signal | Plain meaning | Web app example |
|---|---|---|
| **Latency** | How long requests take. Track failed requests separately; a fast error is still an error. | Page or API response time. Watch the slow end (the slowest 5%), not just the average. |
| **Traffic** | How much demand there is. | Requests per minute, sign-ups per hour, orders per day. A sudden drop to zero is often the loudest sign of breakage. |
| **Errors** | How many requests fail. | Share of responses that are server errors (5xx), failed payments, failed background jobs. Include "succeeded but wrong" where you can detect it. |
| **Saturation** | How full the system is. | Database size vs plan limit, connection pool use, function time limits, free-tier quotas. Things slow down before they hit 100%. |

For a small app, start with errors and an uptime check. Add latency and saturation as traffic grows.

## Alerting rules (each with its why)

1. **Alert on symptoms, not causes.** "Checkout error rate above 2% for 5 minutes", not "CPU at 80%". Why: users feel symptoms. A cause with no symptom may need nothing, and a symptom catches causes you never thought of.
2. **Every urgent alert must need a human, now, and say what to do.** If nobody needs to act, it's not an alert: make it a dashboard or a weekly summary. Why: alerts that need no action train people to ignore alerts.
3. **Two lanes.** Urgent (users affected now): phone push or SMS to the on-call person. Not urgent (a limit at 80%, a slow trend): a chat channel or email digest, reviewed at the monthly checkup. Why: a 3 a.m. phone buzz for something that can wait until Monday burns people out.
4. **Use a duration, not a single blip.** "For 5 minutes" or "3 failed checks in a row". Why: one failed request is noise; sustained failure is a problem.
5. **One incident, one alert.** Group related alerts and silence duplicates during an incident. Why: 40 alerts for one outage hide the one that matters.
6. **Fix or delete any alert that fires and gets ignored.** Review alert noise monthly. Why: alert fatigue starts with one tolerated false alarm.
7. **Every alert links to what to do.** At minimum, a link to the project's emergency notes (`its-broken`). Why: at 3 a.m. nobody remembers the steps.
8. **Try the limit on last month first.** Look back through the records: how often would this have rung, and was it real each time? Fix the number before switching it on.
9. **A new alarm spends its first week as a quiet email.** Turn it into a phone buzz only if it earned it, and switch it on in the morning, not on the way to bed.
10. **Count per alarm how often it was real.** Drop or change the ones that mostly weren't.
11. **Few visitors? Count failures, not shares.** Ring after 2 or 3 failures in 30 minutes; one bad visit out of four is not "25% down".

## Who gets alerted, and how

For a 2-person team, write this down in the monitoring doc:
- **Who** gets urgent alerts in which hours, and who is backup. When someone is on vacation, swap explicitly.
- **How:** phone notification for urgent (chat apps get muted), chat channel for not urgent.
- **How fast:** an honest response time you can keep (for example within 30 minutes during waking hours). Big companies aim for minutes around the clock; a small team should promise what it can actually do.
- **What next:** the alert link opens the emergency notes (`its-broken`).

## Never log secrets or personal data

Don't write these into logs, error reports or analytics: passwords, session IDs, access tokens, API keys, database connection strings, encryption keys, payment card or bank data, government IDs, health data, and full request bodies from login or payment routes. Mask or leave out emails, names and phone numbers unless there's a real need. Why: logs get copied to other services, kept for a long time and read by more people than the database. A secret in a log is a leaked secret.

- Turn on the error tracker's data scrubbing (Sentry scrubs common fields by default; check what your setup sends, and turn off sending user details if you don't need them).
- Log IDs, not people: `user_id=123`, not the email address.
- Search existing logs for keys and emails during setup. If a secret is found, rotate it (`its-broken` if it may have leaked).

## Test that alerts actually fire

An alert that has never fired is an untested promise. For each alert:
1. Trigger it on purpose, in a safe way: a test error from a test page or button (Sentry's Next.js wizard can create an example page), an uptime check pointed at a URL that returns an error, a threshold set low on a test project.
2. Confirm the right person's phone actually buzzed, and the backup's too.
3. Put the threshold back. Record the date in the monitoring doc.
4. Repeat quarterly (the quarterly `checkup` does this).

Never break production to test an alert. Why: the drill must not become the incident.

## Workflow

Copy this checklist into the response and tick it off:

```
Monitoring progress:
- [ ] 1 Listed what matters: key user journeys and what "broken" looks like for each
- [ ] 2 Error tracking set up for browser and server, with scrubbing on
- [ ] 3 Uptime check on home page and a health route
- [ ] 4 Logs searchable, with no secrets or personal data
- [ ] 5 A few symptom-based alerts, in two lanes, each linked to what to do
- [ ] 6 Who gets alerted, how, and how fast: written down
- [ ] 7 Every alert test-fired; dates recorded
- [ ] 8 Monitoring doc saved (references/monitoring-setup-checklist.md)
```

1. **List what matters.** The 3 to 5 user journeys that must work (sign up, log in, the main task, payment). For each: what would "broken" look like, and how would we notice?
2. **Set up each layer** using `references/monitoring-setup-checklist.md`. Ask before adding a new service or package (it's a new dependency and often a new bill).
3. **Write the alerts.** Start with very few: site down, error rate up on a key journey, payments failing, a limit near full (not urgent lane).
4. **Write down people and channels.**
5. **Test-fire every alert.**
6. **Save the monitoring doc** (for example `docs/monitoring.md`), and keep alert settings in code where the tool allows. Why: settings in code get reviewed and can be restored.

## Deeper alerting (added in 0.11)

**Wake a person only if it's actionable, important and urgent**. Everything else becomes a ticket or a chat message. A dashboard nobody opens isn't an alert.

**Alert on symptoms, not causes.** "Checkout slow for 3 minutes" beats "server CPU high". Also alert on the **absence** of normal business events: no orders, no signups in an hour when there usually are some.

**Check uptime from outside, from several places,** with a third-party checker. Your own server can't report that it's down. Add certificate-expiry and domain-expiry checks: certificate lifetimes are shrinking toward 45 days (see `connect-my-domain`).

**Once you have reliability goals, alert on burn rate** (how fast you use up the downtime you allow yourself). Starting table for a 99.9% goal over 30 days:

| Page or ticket | Burn rate | Long window | Short window | Budget used |
|---|---|---|---|---|
| Page | 14.4× | 1 hour | 5 minutes | 2% |
| Page | 6× | 6 hours | 30 minutes | 5% |
| Ticket | 1× | 3 days | 6 hours | 10% |

Both windows must be over the line; the short one makes the alert stop about 5 minutes after errors stop. Most hosted monitoring tools can do this; set it up in theirs rather than building it.

**Low traffic warning.** With 10 requests an hour, one failure is a 10% error rate and would page. Fixes: a scripted check that runs every minute so there's steady traffic, group related routes into one alert, retries with backoff in the client, or a longer window or lower target.

**Make outside checks trustworthy**:
- **Check the content, not just "it answered".** A page can return 200 OK and show an error message or a blank screen. Have the check look for a word that only appears when the page really works (for example the product name on the pricing page).
- **One check does a real job:** signs in as a test person and sees the right name on the screen in under a few seconds. If that works, nearly everything under it works.
- **Keep the alarm tool off the host it watches.** If the host goes down, both go quiet.
- **Add one "must always be true" check:** paid orders equal payments received, no booking without a customer. It finds quiet damage no error ever shows.
- **An app with AI in it** also needs an alarm for the same step repeating again and again, and for a sudden jump in words used (tokens).
- **Confirm before alerting.** When a check fails, have it retry right away from a second location. Alert only if both fail. Why: one network hiccup between the checker and you is not an outage.
- **Use "normal" from your own history, not a guess.** Base slow-page thresholds on the middle value (median) and how far values usually drift from it, not the average. Why: one very slow request drags the average up and makes normal days look bad.
- **One score for "is it fast enough" (Apdex).** Pick a target time T (say 1 second). Requests under T count as happy, up to 4×T as tolerating, slower as frustrated. Score = (happy + half of tolerating) ÷ all requests, from 0 to 1. Many monitoring tools show this already; alert when it drops, not on single slow requests.

**Judge your alerts** by: did each page matter (precision), did each real problem page (recall), how fast it fired, how fast it stopped. Review monthly in `checkup`; delete or fix any alert that paged for nothing.

## Output

A monitoring doc: what's watched (per journey and per golden signal), each alert with its threshold, lane, recipient and what-to-do link, who's on call and how fast, logging rules, and the test-fire log with dates.

## Common mistakes

- **Installing Sentry and calling it done.** No alert rules, nobody notified, nobody looks.
- **Only monitoring from inside.** If the host or DNS is down, inside tools go quiet too. An outside uptime check catches it.
- **Alerting on everything.** Ten useless alerts a day and the real one is missed.
- **Alerts to a shared inbox nobody owns.**
- **Logging whole request bodies** and leaking passwords and emails into logs.
- **Never testing alerts.** The phone number was wrong all along.
- **An uptime check that only looks for "200 OK".** The site was "up" for a week while showing an error page.
- **Forgetting background jobs.** A nightly job that stops running throws no error. Alert when it *doesn't* report success.

## Stays human

Claude plans, configures on request and tests safely; people decide:
- Who is on call, when, and the promised response time.
- Paying for monitoring tools or higher plans, and adding any new service.
- Whether to have a public status page, and what it says during an incident.
- What personal data, if any, may appear in logs or error reports.

## Next step

Alert fires for real → `its-broken`. About to release → `ship-it` (who watches after release, and for how long). Monthly → `checkup` checks alerts still work.
- An alert fired → `its-broken`. Tell users about it → `tell-users-its-down`. Check the alerts every month → `checkup`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
