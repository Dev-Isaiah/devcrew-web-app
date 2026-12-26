---
name: respond-to-a-hack
description: 'You may have been hacked: do this first. Say "I think I got hacked", "data leak", "someone got into my app". Use right away when a stranger may have got in or data may have leaked.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: incident-responder
  level: advanced
---

# Respond to a hack

> **In plain English:** The fire plan for a break-in. First stop the fire spreading, without wiping away the footprints. Then lock every door, find out what was taken, rebuild what the burglar touched, tell the people affected honestly, and learn how they got in.
>
> **Use it when:** you think someone got in, or to write the plan before it ever happens.
> **You get:** a step-by-step response with a running timeline (`references/incident-log-template.md`), and a short plan for next time.
> **Usually takes:** Hours to days; the plan takes an hour.
> **Phase:** Live (Lock 3)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Taking the app offline, wiping or rebuilding systems, force-resetting users, and any message to users, customers, regulators or police need the user's OK first. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## First ten minutes

1. **Start the log.** Open `references/incident-log-template.md` and write the time and what was noticed. Every action from now on goes in it with a time.
2. **Don't destroy evidence.** Don't delete the attacker's files, accounts or logs, and don't wipe servers yet. You'll need them to know what happened.
3. **Don't contact or "hack back" the attacker.** Don't pay a ransom without legal advice.
4. **Pick who decides.** One person makes the calls (can take the app offline, approve spending). Write their name down.
   Tell only the people who need to know, and keep "we know" apart from "we think" in the log. Early guesses written down as facts come back later.
5. **Get help early if data of real people may be involved:** a lawyer, and an incident response firm or the host's security team. Check if cyber insurance applies before spending.

## Workflow

Copy this checklist into the response and tick it off:

```
Respond to a hack progress:
- [ ] 1. How bad is it? (severity)
- [ ] 2. Contain: stop the damage
- [ ] 3. Cut the attacker off
- [ ] 4. Find out what happened (timeline)
- [ ] 5. Rebuild from known good
- [ ] 6. Tell the people who need telling
- [ ] 7. Blameless review and fixes
```

### 1. Severity

| Level | Meaning | Pace |
|---|---|---|
| 1 Attempt | Attack tried, nothing got in | Fix the hole this week |
| 2 Inside, no data | Attacker got in, no sign data was taken | Today |
| 3 Data exposed | Personal, payment or customer data may have been seen or taken | Now; lawyer involved |

Don't over- or under-react; this table decides the pace.

### 2. Contain

Stop it spreading while keeping evidence. Options, least to most drastic: block the attacker's IPs or accounts; turn off the broken feature or endpoint; put the app in maintenance mode or point to a status page (`tell-users-its-down`); take it offline. A senior person decides on offline. Copy logs and evidence somewhere safe first (and note a checksum like SHA-256 so you can show it wasn't changed).

### 3. Cut them off

- Rotate **every** key and secret the system could reach: app keys, database passwords, API keys, deploy tokens, webhook secrets, including automation (`fix-a-leaked-key` for each).
- Sign out all sessions; reset admin passwords; check two-step login on every admin account (`lock-my-accounts`).
- Remove accounts, keys, webhooks and OAuth apps the attacker added.
- Close the hole if known (patch, roll back to a safe version, turn off the feature).
- Block the attacker's outbound connections if they planted anything.

### 4. What happened

Build a timeline: when the hole shipped, the first sign of the attacker, what they did, what they could reach, when it was stopped. Sources: app logs, host and database logs, audit logs, git history, deploy history, the provider's usage pages. Answer: **what data, whose, how many people, since when.** Think about the attacker's likely next step and check there.

### 5. Rebuild

Redeploy affected systems from known-good code and fresh keys ("nuke from orbit"). Restore data from a backup taken before the attack if data was changed (`test-backups`). If you choose not to rebuild something, the person in charge accepts that risk in writing.

### 6. Tell people

Laws and contracts may require notice within days (some within 72 hours), to users, customers, regulators or, for government work, the agency (`legal-check` lists what to ask; a lawyer decides). Cover-ups get found and make it far worse. Draft a plain notice: what happened, when, what data, what you've done, what they should do (reset password, watch for phishing), how to contact you. Force password resets if there's any chance passwords or sessions were taken. All messages need the user's OK before sending.

### 7. Blameless review

After some sleep: how did they get in, why wasn't it caught sooner, what would have stopped it. Look for process gaps, not a person to blame. Turn each lesson into a ticket: faster patching, a missing guard (`lock-it-down`), alerts (`watch-for-attacks`), a review, a security test by a professional. Track time to notice, time to contain, time to recover.

## Write the plan before you need it

Fill `references/breach-plan-template.md` once (an hour): who decides, who to call, where backups are, how to lock things down, the severity table. Practice it once a year with a table-top run ("an alert says the database was dumped; what do we do?").

## Common mistakes

- **Wiping and rebuilding first**, so nobody ever knows what was taken.
- **Rotating some keys**, missing automation and CI tokens.
- **Staying quiet** hoping nobody notices.
- **Blaming one person** and fixing nothing.

## Stays human

- Taking the app offline; paying for outside help.
- Every message to users, customers, regulators or police.
- Legal decisions about notice.

## Next step

- One leaked key → `fix-a-leaked-key`.
- Alarms that would have caught it → `watch-for-attacks`.
- Someone reported the hole → `take-security-reports`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
