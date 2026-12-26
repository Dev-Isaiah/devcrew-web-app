# Monitoring setup checklist

Work through the sections in order, then fill in the monitoring doc at the bottom and save it as `docs/monitoring.md` (or wherever the project keeps ops docs). Ask the human before adding any new tool, package or paid plan.

---

## 1. What matters

- [ ] List the 3 to 5 user journeys that must work (for example: sign up, log in, create the main thing, pay, receive the email).
- [ ] For each journey: what does "broken" look like to a user, and which layer would notice (error tracking, uptime check, logs, a metric)?
- [ ] List background work that runs without a user watching (scheduled jobs, webhooks, email sending, imports). Each needs a way to notice when it **stops**.

## 2. Error tracking

- [ ] Set up for **both** browser and server code. (For Next.js, Sentry's setup wizard creates the config files for client, server and edge.)
- [ ] The secret auth token used to upload source maps lives in environment variables or the CI's secret settings, never in the code.
- [ ] Source maps uploaded, so error reports show your real code instead of minified code.
- [ ] Releases tagged (the commit or version), so you can see which deploy introduced an error.
- [ ] Environments separated: production errors don't mix with preview and local ones.
- [ ] Data scrubbing on. Review what user details the setup sends by default and turn off what you don't need.
- [ ] Test error sent from a test page or button, and seen in the dashboard. (Errors thrown from the browser's developer tools console may not be captured; use a real button.)

## 3. Uptime checks

- [ ] Run from **outside** your host, so it still works when your host doesn't.
- [ ] Check the home page **and** a health route (for example `/api/health`) that does one cheap database read and returns success or failure. Why: the home page can load from cache while the database is down.
- [ ] The health route reveals nothing sensitive (no versions, no keys, no error details), and is cheap enough to be hit every minute.
- [ ] Check interval: every 1 to 5 minutes. Alert after 2 to 3 failures in a row, not one.
- [ ] Checks from more than one region if the tool offers it, to avoid false alarms from one bad network path.
- [ ] Certificate expiry and domain expiry warnings switched on if the tool offers them.

## 4. Logs

- [ ] You know where production logs are, and both people can open them.
- [ ] You can search by request ID, user ID and time window. If not, add a request ID to log lines.
- [ ] Log lines are structured (key=value or JSON) where practical, so they can be filtered.
- [ ] Production log level: warnings and errors, plus key business events (order created, payment failed). Not every debug line. Why: too many logs cost money and bury the useful ones.
- [ ] How long logs are kept (retention), and whether that's long enough to investigate something found a week later.
- [ ] **No secrets or personal data:** no passwords, tokens, API keys, session IDs, connection strings, card or bank data, government IDs, health data, full login or payment request bodies. Emails and names masked or replaced by IDs.
- [ ] Searched existing logs for leaked keys and emails. Anything found: rotate the secret, clean up where possible, and tell a human.

## 5. Alerts

For each alert, fill a row in the alert table below. Start small.

Suggested first set for a small web app:

| Alert | Lane | Example threshold |
|---|---|---|
| Site or health route down | Urgent | 3 failed checks in a row |
| New error type in production | Not urgent (urgent if on a key journey) | First occurrence |
| Error rate up on a key journey | Urgent | Above about 2% of requests for 5 minutes (tune to your traffic) |
| Payments failing | Urgent | Several failures in a row, or a failure rate clearly above normal |
| Scheduled job didn't report success | Urgent or not, by impact | No success signal within its expected window |
| A limit getting full (database size, quota, spend) | Not urgent | 80% of the limit |

Rules for every alert:
- [ ] It's a **symptom** users feel (or a limit about to cause one), not a background cause.
- [ ] It needs a human to act. If not, make it a dashboard or a digest instead.
- [ ] It uses a duration or a count, not a single blip.
- [ ] Its message says what's wrong in plain words and links to what to do (`its-broken` notes).
- [ ] It goes to a named person, not a shared inbox.

## 6. People and channels

- [ ] Who gets urgent alerts, in which hours, and who is backup.
- [ ] Urgent lane reaches a phone (push notification or SMS). Not-urgent lane goes to a chat channel or email.
- [ ] Agreed response time, honest for the team's size.
- [ ] Vacation handover: who swaps in, and how the alert routing is changed and changed back.

## 7. Test-fire every alert

- [ ] Each alert triggered on purpose, safely (test error, check pointed at a failing URL, low threshold on a test project). Never by breaking production.
- [ ] The right person's phone buzzed. The backup's too.
- [ ] Threshold put back. Date recorded below.
- [ ] Next test date set (quarterly).

## 8. Optional: status page

- [ ] Worth it once there are paying customers or enough users that "is it down?" messages pile up during an incident.
- [ ] Who updates it during an incident, and who approves the wording (a human).
- [ ] Hosted separately from the app, so it stays up when the app is down.

---

## Monitoring doc template

```markdown
# Monitoring

Last reviewed: YYYY-MM-DD by <name>

## Tools
- Error tracking: <tool, project link>
- Uptime checks: <tool, link>
- Logs: <where, retention>
- Status page: <link or "none yet">

## Key journeys
| Journey | "Broken" looks like | Noticed by |
|---|---|---|
| Sign up | Form errors or no confirmation email | Error tracking + email job alert |

## Alerts
| Alert | Signal | Threshold | Lane | Goes to | What to do | Last test-fired |
|---|---|---|---|---|---|---|
| Site down | Uptime | 3 failed checks | Urgent | <name>, backup <name> | <link to emergency notes> | YYYY-MM-DD |

## On call
- Urgent alerts: <name> (<hours>), backup <name>
- Response time: <e.g. within 30 minutes, 8:00 to 22:00>
- Vacation swaps: <how>

## Logging rules
- Never logged: passwords, tokens, API keys, session IDs, connection strings, card/bank data, government IDs, health data, login/payment request bodies.
- Users appear in logs as IDs only.

## Test-fire log
| Date | Alert | Result | By |
|---|---|---|---|
```
