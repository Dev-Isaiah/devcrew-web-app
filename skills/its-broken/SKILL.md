---
name: its-broken
description: 'The live app is down or wrong: fix it calmly. Say "the site is down", "roll back now", "something broke in prod". Use automatically when production is down or wrong, an alert fires, or a deploy went bad.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: site-reliability-engineer
  level: intermediate
---

# It's broken

> **In plain English:** When production breaks, limit the harm first, understand it second, and learn from it third. Think of a kitchen fire: you turn off the gas and grab the extinguisher before asking who left the towel on the stove. When you do ask, it is to move the towel hook, not to blame the cook.
>
> **Use it when:** real users are hurt right now, or might be (site down, wrong data, leaked key, bad deploy).
> **You get:** an incident log filled in as you go, customer messages, and a blameless postmortem afterward.
> **Usually takes:** minutes to hours during the incident; 1 to 2 hours for the postmortem a few days later.
> **Phase:** Run

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define severity levels, contacts, a runbook or a status page, use those. This skill fills the gaps.

**Project state:** Read the project state first, if the project has one. When done, update it. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

This is the owner's own incident procedure. The `engineering:incident-response` skill may also be installed. When both apply, follow this one and the project's runbook.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Users can't do the main thing, or see wrong numbers, wrong data or someone else's data.
- An alert fires, a deploy went bad, or a customer reports something serious. (Alerts come from `set-up-alarms`. If a user found it before an alert did, note that for the postmortem.)
- A secret (API key, token, password) may have leaked.
- After it's over: to write the postmortem.

**Declare early.** Call it an incident when any of these is true:
- Customers can see it.
- You need help from a second team.
- It's still unsolved after about an hour of focused work.

Why: closing a false alarm is cheap; a late declaration is not.

## Workflow

Copy this checklist into the response and tick it off:

```
Incident progress:
- [ ] 1. Declared: name, severity, incident lead, who changes production, start time; incident doc opened from references/incident-runbook.md
- [ ] 2. What changed? Evidence, change, testable guess, quick check
- [ ] 3. Bleeding stopped (flag off / roll back / pause / rotate / stop bad writes); evidence saved; temporary changes logged
- [ ] 4. Possible data exposure? If yes: STOP, hand to humans, follow the data-exposure branch
- [ ] 5. People told (first message, next update time, updates until resolved)
- [ ] 6. Resolved and verified (symptom gone, watched afterward, every temporary change undone)
- [ ] 7. Postmortem written with references/postmortem-template.md, reviewed and shared
```

### 1. Declare and pick a severity

| Level | What it looks like | Response |
|---|---|---|
| SEV1 | Down for everyone; data lost or corrupted; data possibly seen by the wrong people; secret leaked | Drop everything. Tell the customer contact fast. Postmortem required. |
| SEV2 | A core feature broken for many users; wrong prices or totals; saves failing | Fix or roll back the same day. Postmortem required. |
| SEV3 | Minor, workaround exists, one user affected, cosmetic | Normal ticket. Postmortem optional. |

When unsure, pick the higher level. You can lower it later. Name one **incident lead** who makes the calls. On a tiny team the lead may also send updates. That is fine, but say so.

Roles, even if one person holds several:

| Role | Job |
|---|---|
| Incident lead | Keeps the big picture and the incident doc; decides; hands out work |
| Hands on production | The **only** person who changes production during the incident. Everyone else, Claude included, proposes changes to them and says what they are about to try before trying it |
| Communicator | Sends updates to customers and stakeholders on the promised schedule |
| Note-taker | Logs every temporary change (flag turned off, job paused, rollback) so each one is undone later |

**Why "one pair of hands":** well-meaning people making uncoordinated fixes at the same time is a classic way a small incident becomes a big one. Nobody can tell which change helped or hurt.

**Where the incident doc lives:** somewhere that does not depend on the broken system. Not in the app that is down, and not only in a chat on the affected workspace.

**Handing over the lead** (shift end, fatigue): say it out loud, "You are the incident lead now", and wait for a clear yes. Write the handover time in the timeline.

### 2. Find what changed

Most incidents follow a change. Claude can check, read-only: recent production deploys, runtime errors in the last hour, the latest migration (database structure change), and recent config changes. Write findings in the timeline with times.
**First question, out loud: what changed in the last 24 hours?** Code or a setting is behind about two outages in three. Then put a broken request next to a working one and compare them field by field: which browser, which plan, which country, how old the account.

Work from evidence, not guesses. Ask four questions, in order:
1. What do the logs or graphs show that proves the problem is real, and when did it start?
2. What changed around that time (deploy, migration, config, a third party's status page)?
3. What is the most likely cause, stated so it can be proved wrong?
4. What quick, safe check would prove or disprove it?

Avoid "restart it and see". Why: it can hide the evidence and teaches nothing.

About every 30 minutes the lead asks: is the current approach still working, or should we try something else? Often the answer is: stop diagnosing and roll back.

### 3. Stop the bleeding

The goal now is to limit harm, not to find the root cause. Priority order: stop the bleeding → restore service → keep the evidence.

Before any move that destroys evidence (restart, redeploy, deleting a bad row), export the relevant logs and screenshot the graphs with times.

| Situation | First move |
|---|---|
| New feature behind a flag misbehaving | Turn the flag off. No deploy needed, so it is the lowest-risk move there is. |
| Bad deploy | Roll back the code to the last good deployment. Remember: it usually does not undo database changes. Also, the older build runs with the environment variable values it was built with. If you just rotated a leaked key, confirm the rolled-back build is not still using the old one. |
| One feature misbehaving | Turn it off (feature flag, config switch) if the project has one. |
| Data at risk or actively leaking | Pause or take the app offline on purpose, and say so to users. |
| Secret leaked | Rotate it: create a new key → put it in the right environment → redeploy if the host needs that → revoke the old one → check logs for use of it. Deleting it from git history does not make it safe. |
| Bad data being written | Stop the writer first. Do not restore the whole database in place in a panic. Restore to a separate copy and copy back only the damaged rows (see `test-backups`). |

Fixing forward is only safe when tests are fast, deploys are quick and monitoring can confirm the fix within minutes. Otherwise roll back.

Claude proposes these moves and can prepare commands. A person performs production actions, unless they explicitly tell Claude to do that exact action.

### 4. Data-exposure branch (escalate to humans immediately)

Use this branch if any data may have reached someone who shouldn't have it, or a secret with data access leaked:

1. Tell the user plainly: "This may be a data exposure. The decisions from here are yours and may have legal weight."
2. Keep evidence. Do not delete logs, rows or accounts. Export logs for the time window.
3. Help scope it: which data, which customers, which time window, seen by whom. Write it down.
4. Hand these to people: whether and how to notify customers, whether a lawyer or the customer's security contact is needed, and any legal notice duties. Use `legal-check` to draft questions, never answers.

Claude never contacts customers, regulators or the public. Claude never states that notification is or isn't required.

### 5. Tell people

Use the message template in `references/incident-runbook.md`. Every message says:
- what users will notice,
- what we've done,
- what they should do now,
- when the next update comes.

Send an update even when there's nothing new. Don't guess about the cause in customer messages.
**The first message goes out within minutes,** even if it only says "we see it, we're on it, next update at 3:30".

### 6. Resolve

1. The symptom is gone, confirmed by someone other than the fixer if possible.
2. Watch for a while after the fix.
3. Undo every temporary measure on the note-taker's list (unpause, restore normal deploys after a rollback, decide each flag).
4. Open the postmortem ticket. The incident ticket stays open until the postmortem is reviewed.

### 7. Blameless postmortem

**When one is needed:** any SEV1 or SEV2, any data loss, any rollback or manual intervention, and anything a user found before monitoring did. Anyone involved may also ask for one. A near miss (it almost broke, or broke only for staff) deserves a short one. Why: small warnings are the cheapest lessons.

**When to write it:** draft it within a few days, after the incident is over but while memories are fresh.

**How:**
- **Build the timeline from records,** not memory: chat messages, deploy logs, graph screenshots. Include the paths you tried that did not work and the fixes you considered.
- **Ask "why did that action make sense at the time?"** Drop "should have" and "could have". Why: they judge the past with knowledge nobody had then.
- **No "be more careful" actions.** Plan for a future where people are exactly as careful as today. Real actions look like: a new test that fails the build, a new alert, extra review for this kind of change, or a practice run of this failure.
- **Expect several causes.** One cause is rarely the whole story. Ask "what surprised us?" and "what have we learned since?"
- **A quick fix gets an end date** in its ticket, and the same weak spot gets looked for elsewhere.
- **Ask what was missing to see it sooner.** Any signal that would have caught it earlier (a log line, a metric, an alert) becomes a detect action. Hand new alerts to `set-up-alarms`.
- Every action item is tagged prevent, detect or recover. Each has an owner, a due date, and a priority that matches the harm.
- No customer names or personal data in the postmortem.
- **Reviewed, then shared.** A second person checks it with the review list in the template. Why: an unreviewed postmortem tends to be forgotten. Share it with everyone who could learn from it.

Check the draft against the template, fix gaps, re-check.

**Practice between incidents:** once in a while, replay an old postmortem as a drill. Someone plays the incident lead using only the runbook, while another person reveals what happened next. Why: incident skills fade fast when unused, and this keeps the roles familiar.

## Deeper practice (added in 0.11)

**Three hats.** Incident commander (decides and assigns), communications lead (updates people, keeps notes), operations lead (does the hands-on fixing). One person can wear all three at first; hand off comms as soon as a second person is there. Solo: set a timer for updates and use `tell-users-its-down` templates.

**Triage questions first:** how many users, everywhere or one place, which key journeys are broken? A big visible outage justifies a riskier fix; a small one calls for care not to make it worse.

**Mitigate before you understand.** People want it working again. The explanation can wait. Keep a toolbox of safe, generic moves you can use without knowing the cause:
- Roll back the last deploy (`deploy-automatically` has the steps).
- Turn off the newest feature flag.
- Restart, or add capacity.
- Pause the job or the rollout that's running.
Weigh each against the risk of doing nothing.

**Test several guesses at once** and try to disprove each; the first safe fix that works wins. Hunting one "root cause" while users suffer is the slow path.

**Don't resume a paused rollout** until the cause is known.

**Security incidents go to Security.** If data may have been exposed, an account taken over, or a key leaked, hand off to `respond-to-a-hack` (or `fix-a-leaked-key` for a key) right away. They decide what's said publicly and when.

**Resolved means:** the cause is known and won't recur, or a stable fix or rollback is in and the bad change is blocked from redeploying, or normal work can safely take over. Use a "watching" state between "fixed" and "resolved"; announce "resolved" on every channel you used.

**Runbooks per known problem.** After each incident, write or update a short runbook for that failure (what you saw, where to look, what fixed it). Rehearse them once in a while.

**Judge decisions by what was known at the time,** not by how they turned out (outcome bias). That's what keeps people willing to act fast next time.

**Claude in an incident:** suggest and explain; ask before changing anything in production; every change must be reversible and checked right after. Start read-only.

## Output

- During: `references/incident-runbook.md`. Copy it to a dated file and fill it in as you go. Times matter more than polish.
- After: `references/postmortem-template.md`.

## Common mistakes

- **Investigating while it's still burning.** Roll back first; the old build is right there.
- **Assuming rollback fixed the data.** Code went back; bad rows stayed.
- **Silence.** Customers forgive outages faster than they forgive not being told.
- **Scrubbing git instead of rotating the key.** Once pushed, assume it was copied.
- **Postmortems that name a culprit.** People stop reporting problems, and the system stays broken.
- **Several people changing production at once.** Nobody knows which change did what. One pair of hands.
- **Forgetting the temporary fixes.** A flag left off or a job left paused becomes next month's mystery. Log each one and undo it.

## Stays human

Claude assists; people decide:
- Declaring and closing the incident, and its severity.
- Every production action: rollback, pause, key rotation, restore.
- Anything said to customers, and when.
- Everything in the data-exposure branch: notification, legal questions, disclosure.
- Which postmortem actions get done, by whom.

## Next step

- Postmortem done → put prevent actions in the tracker; add the lesson to `ship-it`'s checklist if a release caused it.
- Damage contained but the cause isn't found yet → `fix-a-bug`.
- Missing or noisy alerts → `set-up-alarms`.
- Bad data or a restore was needed → `test-backups` to practice that restore before next time.
- Users need an update → `tell-users-its-down`. Would you have noticed sooner? → `set-up-alarms`. Possible breach → `respond-to-a-hack`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
