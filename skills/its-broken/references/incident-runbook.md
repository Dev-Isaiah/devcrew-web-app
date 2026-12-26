# Incident runbook

A fill-in log to follow while production is broken: who does what, how to stop the damage, and what to tell people.

*Words used here: SEV (severity level, how bad it is; SEV1 is worst), rollback (putting the previous working version back), feature flag (an on/off switch for a feature, flipped without a new deploy), rotate a secret (make a new key, switch to it, cancel the old one), migration (a script that changes the database structure).*

## Contents
- Header
- 0. Severity levels
- 1. Detect and confirm
- 2. Stop the bleeding
- 3. Tell people (message template)
- 4. Data-exposure branch
- 5. Resolve
- 6. Timeline
- 7. Temporary changes to undo

*Copy this file to `docs/incidents/YYYY-MM-DD-short-name.md` (or wherever the project keeps them) when something goes wrong. If the repo or its host is part of the outage, keep the doc somewhere that still works (a shared document outside the affected system) and copy it back later. Fill it in as you go; timestamps matter more than pretty writing. Read it once a quarter so you are not reading it for the first time during an outage.*

**Incident name:** ______________________
**Declared by:** ______ **Declared at (time, timezone):** ______
**Incident lead (makes the calls):** ______ **Customer contact (sends messages):** ______
**Hands on production (the only person who changes it):** ______ **Note-taker:** ______
**Severity:** SEV__ *(you can change it later)*

*Everyone else proposes changes to the hands-on person and says what they are about to try before trying it. Lead handover: say "You are the incident lead now", wait for a clear yes, and log the time.*

---

## 0. Severity levels

| Level | What it looks like | Response |
|---|---|---|
| **SEV1** | Down for everyone; data lost or corrupted; data possibly seen by the wrong people; secret leaked | Drop everything. Tell the customer contact fast. Postmortem required. |
| **SEV2** | A core feature broken for many users; wrong prices or totals; saves failing | Fix or roll back the same day. Postmortem required. |
| **SEV3** | Minor, workaround exists, one user affected, cosmetic | Normal ticket. Postmortem optional. |

*Wrong money is at least SEV2, even if it's "only" a few cents.*

---

## 1. Detect and confirm (first 5 minutes)

- [ ] What was noticed, by whom, when: ______
- [ ] Is it real? Reproduce once, on staging if possible. Never by editing production data.
- [ ] What changed recently? Last production deploy time: ______ Last migration: ______ Last config change: ______ Third-party status: ______
  - *Claude can help, read-only:* "Show the last 3 production deploys, runtime errors in the last hour, and the latest migrations."
- [ ] Evidence the problem is real (log line, graph, error count) and when it started: ______
- [ ] Most likely cause, stated so it can be proved wrong: ______ Quick safe check: ______
- [ ] Severity written at the top.
- [ ] Every 30 minutes: is the current approach working, or should we roll back / try another path?

## 2. Stop the bleeding

*Limit harm now. Root cause later. Order: stop the bleeding, restore service, keep the evidence. Before a restart, redeploy or data fix, export the logs and screenshot the graphs with times.*

**First: new feature behind a flag? Turn the flag off.** No deploy, lowest risk. Log it in section 7.
- [ ] Flag turned off: ______ at ______

**A. Bad deploy? Roll back the code.**
- [ ] Rolled back to deployment ______ at ______
- [ ] Remember: code rollback usually does not undo database migrations or environment variable changes.
- [ ] Remember: some hosts pause automatic deploys after a rollback (for example Vercel). Undo that when fixed.

**B. One feature misbehaving? Turn it off.**
- [ ] Flag or setting turned off: ______ at ______

**C. Data at risk or actively leaking? Take the app offline on purpose.**
- [ ] Paused at ______ Resumed at ______
- [ ] Users told it is offline intentionally.

**D. Secret leaked? Rotate it.**
- [ ] Which secret: ______
- [ ] New secret created in the provider's dashboard (follow the provider's current rotation docs).
- [ ] New value set in the right environment only (production vs preview).
- [ ] Redeployed if the host only applies variable changes to new deployments.
- [ ] Old secret revoked once the new deployment is healthy.
- [ ] Logs checked for use of the old secret since the leak.
- [ ] Do not rely on removing it from git history; assume it was copied.

**E. Bad data being written?**
- [ ] Stopped whatever is writing (job disabled, rollback, pause).
- [ ] Do not restore the whole database in place without thinking: it can take the app offline and wipe everything since the backup.
- [ ] Prefer: restore a backup into a separate copy, then copy back only the damaged rows (see the backup restore drill in `test-backups`).

## 3. Tell people

*The customer contact sends; the incident lead supplies the facts. Plain words. No guessing about cause.*

> **Subject:** [Product] issue, [SEV level], [time]
> **What you'll notice:** ______
> **What we've done:** ______ (for example: rolled back to yesterday's version)
> **What to do now:** ______ (for example: don't send quotes created after 2 pm until we confirm totals)
> **Next update by:** ______

- [ ] First message sent at: ______
- [ ] Updates every ___ (send one even if nothing is new) until resolved.
- [ ] "Resolved" message sent at: ______

## 4. Data-exposure branch (only if data may have reached the wrong people)

*SEV1. Hand decisions to humans now. Speed matters, and so does keeping evidence.*

- [ ] Take the app offline (2C) if the exposure is still possible.
- [ ] **Do not delete logs, rows or accounts.** Export app and database logs for the time window.
- [ ] Scope it in writing: which data, which customers, which rows, which time window, seen by whom.
- [ ] Likely causes to check: a table with missing or wrong access rules, a server route that trusts an ID from the client, a leaked server key.
- [ ] Fix the cause, add a test that proves the fix, deploy.
- [ ] People decide (not Claude): who tells affected customers and how; whether the customer's security contact must be told; whether a lawyer is needed for notification rules.

## 5. Resolve

- [ ] Symptom gone, confirmed by ______ at ______
- [ ] Every row in section 7 undone or decided (unpaused, rollback undone, flag decision made).
- [ ] Watched for problems for a while after the fix.
- [ ] Postmortem ticket created, with a due date. Incident stays open until the postmortem is reviewed.

## 6. Timeline (fill in during the incident)

| Time | What happened / what we did | Who |
|---|---|---|
| | | |
| | | |

*Log paths that did not work too; the postmortem needs them.*

## 7. Temporary changes to undo

| Time | Change (flag off, job paused, rollback, rate limit, manual data fix) | Who made it | Undone or decided at |
|---|---|---|---|
| | | | |

---

*See also: Atlassian incident management guides on severity levels and incident communication; GitHub Docs, "Removing sensitive data from a repository"; Vercel docs "Instant Rollback" and "Environment variables" as platform examples.*
