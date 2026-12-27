---
name: its-broken
description: 'The live app is down or wrong: fix it calmly. Say "the site is down", "roll back now", "something broke in prod". Use automatically when production is down or wrong, an alert fires, or a deploy went bad. Start this skill first when a request matches.'
---

# It's broken

Project rules win (severity, contacts, runbook, status page), then this skill, over any installed `engineering:incident-response`. First read `../ask-the-crew/references/plain-talk.md` and the project state; update it when done.

**Claude:** start read-only. Propose moves and prepare commands; a person performs production actions unless they tell Claude to do that exact one. Keep every change reversible and check it right after.

Copy the steps as a checklist and tick them off.

1. **Declare early:** customers can see it, a second team is needed, or it's unsolved after about an hour. Copy `references/incident-runbook.md` to `docs/incidents/YYYY-MM-DD-short-name.md`, or somewhere that doesn't depend on the broken system. Ask how many users, where, which key journeys. If unsure, pick the higher severity.

| Level | Looks like | Response |
|---|---|---|
| SEV1 | Down for everyone; data lost, corrupted or maybe seen by the wrong people; secret leaked | Drop everything, tell the customer contact fast |
| SEV2 | Core feature broken for many; saves failing; wrong money, even cents | Fix or roll back same day |
| SEV3 | Minor, workaround, one user, cosmetic | Normal ticket |

   Roles (one person may hold several; say so, and hand off comms once a second person joins):
   - **Lead:** decides, assigns, keeps the doc. Handover: "You are the incident lead now", wait for a clear yes, log the time.
   - **Hands on production:** the only person who changes it, or nobody knows what helped.
   - **Communicator:** updates on schedule. Solo: set a timer.
   - **Note-taker:** logs every temporary change.

2. **What changed in the last 24 hours?** Check deploys, the last hour's runtime errors, migrations, config, third-party status. Log findings with times. In order: prove it's real and when it started; what changed then; a likely cause that can be proved wrong; a quick safe check. Compare a broken request with a working one field by field. Test several guesses at once; the first safe fix that works wins. Every 30 minutes: is this working, or roll back?

3. **Stop the bleeding before finding the cause.** Before any restart, redeploy or data fix, export logs and screenshot graphs with times. Weigh each move against doing nothing; a big outage justifies more risk.
   - **New or misbehaving feature:** turn off its flag or setting. Lowest risk.
   - **Bad deploy:** roll back to the last good one (`deploy-automatically`). This usually doesn't undo migrations or bad rows. The old build keeps its old environment values: confirm none is a leaked key. Once fixed, resume automatic deploys if paused.
   - **Data at risk or leaking:** take the app offline and tell users.
   - **Secret leaked** (`fix-a-leaked-key`): create a new one (provider's current docs), set it in the right environment only, redeploy if needed, revoke the old one once healthy, check logs for its use. Git cleanup doesn't make it safe.
   - **Bad data being written:** stop the writer. Don't restore the whole database in place without thinking: it can take the app offline and wipe everything since the backup. Prefer restoring to a separate copy and copying back only damaged rows (`test-backups`).
   - **Cause unknown:** roll back the last deploy, turn off the newest flag, pause the job or rollout (don't resume a rollout until the cause is known), add capacity, or restart (never just "to see").
   - **Fix forward** only if tests and deploys are fast and monitoring confirms within minutes.

4. **Possible data exposure, account takeover or leaked data key:** SEV1. Stop and say: "This may be a data exposure. The decisions from here are yours and may have legal weight." Hand off to `respond-to-a-hack` now. Delete no logs, rows or accounts. Export logs for the window. Record which data, customers, time window and who saw it. Check access rules, routes trusting a client's ID, leaked server keys. Add a test that proves the fix. Use `legal-check` to draft questions, never answers. Claude never contacts customers, regulators or the public, and never says whether notification is required.

5. **Tell people within minutes,** even just "we see it, we're on it, next update at 3:30". Use the runbook message or `tell-users-its-down`. Update on time until resolved, even with no news. Don't guess the cause.

6. **Resolve.** Symptom gone, confirmed by someone other than the fixer if possible. Call it "watching" for a while. Undo or decide every temporary change. "Resolved" means the cause is known and won't recur, a stable fix or rollback is in and the bad change can't redeploy, or normal work can safely take over. Announce it on every channel used. Open a postmortem ticket with a due date; close the incident ticket only after the postmortem is reviewed.

7. **Postmortem** with `references/postmortem-template.md`. Required for SEV1, SEV2, data loss, rollback, manual intervention, anything a user found before monitoring, or if anyone involved asks. Near misses get a short one. Draft within a few days, finish within a week. Write or update a short runbook for this failure (what you saw, where to look, the fix).

**Between incidents:** read the runbook quarterly; replay an old postmortem as a drill, the lead using only the runbook.

**Theirs to decide:** declaring, closing, severity, production actions, what customers are told and when, everything about exposure (notifying, a lawyer, the customer's security contact), postmortem actions and owners.

**Next:** cause not found: `fix-a-bug`. Missing or noisy alerts: `set-up-alarms`. Caused by a release: add the lesson to `ship-it`'s checklist.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
