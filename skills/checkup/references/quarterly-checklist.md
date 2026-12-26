# Quarterly checklist

Every third checkup, do the full monthly checklist (`monthly-checklist.md`) **plus** everything below. Plan 2 to 3 hours, and book the retro with the whole team.

---

## 1. Fire drill every alert (→ `set-up-alarms`)

An alert that has never fired is an untested promise.

- [ ] Trigger a test error and confirm it reaches the error tracker and notifies the right person.
- [ ] Make the uptime check fail on purpose (for example point a test check at a page that returns an error, or pause a test deployment) and confirm the right phone buzzes.
- [ ] Confirm the backup person also gets urgent alerts.
- [ ] Record the date of each drill in the monitoring doc.

## 2. Full access review

- [ ] For every service on the access list (code host, hosting, database, tracker, registrar, DNS, email, error tracker, payments, password manager, shared inboxes), list every person, bot and key, with access level.
- [ ] Remove people who left. Downgrade admins who don't need admin. (Human does this.)
- [ ] Every admin has two-factor login (2FA).
- [ ] Every API key and deploy key has a known owner and purpose. Unknown keys get investigated, then revoked if nobody claims them (human decides).
- [ ] Shared secrets older than the team's rotation period, or known by someone who left, get a rotation ticket.
- [ ] Recovery details are current: registrar and host account recovery emails, phone numbers, backup codes stored in the password manager.

## 3. Backup restore drill (→ `test-backups`)

- [ ] Run the scheduled drill, rotating the scenario (full restore, one customer's data from a point in time, oldest backup).
- [ ] Record how long it took and how much data would have been lost.

## 4. Dependencies, bigger picture (→ `update-packages`)

- [ ] Plan any major framework or runtime upgrade due in the next 6 months.
- [ ] Look for abandoned packages: no release in a year or more, archived repository, unanswered security issues. Ticket a replacement plan for important ones.
- [ ] Remove packages the app no longer uses (ask first; each removal is its own small pull request).

## 5. Tech debt, bigger picture (→ `clean-up-code`)

- [ ] Re-score the whole debt list. Close items that no longer matter. Promote items in code you're about to change.
- [ ] Decide (human) whether the share of each cycle spent on debt is still right.

## 6. Features and costs

- [ ] Review how much each feature is used. Bring any that nobody uses to a human decision: keep it, fix it or remove it.
- [ ] Look at the full quarter's bills together. Any plan that should go up or down?

## 7. Retro

- [ ] Hold the retro: what went well, what hurt, what to change. Keep it blameless.
- [ ] Every action from the retro gets an owner, a date and a ticket.
- [ ] Check last quarter's retro actions: done, or dropped on purpose?

## 8. Review this checklist

- [ ] Any area that was always green and costs effort? Make it quarterly instead of monthly.
- [ ] Any surprise this quarter the checkup didn't catch? Add a line for it.
- [ ] New services added this quarter? Add them to the bills, expiry and access lists.
