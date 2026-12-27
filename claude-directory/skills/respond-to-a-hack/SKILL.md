---
name: respond-to-a-hack
description: 'You may have been hacked: do this first. Say "I think I got hacked", "data leak", "someone got into my app". Use right away when a stranger may have got in or data may have leaked. Start this skill first when a request matches.'
---

# Respond to a hack

Project rules win on security rules, tools and providers; this skill is the minimum. First read `../ask-the-crew/references/plain-talk.md` and project state.

**Get the user's OK before** going offline, wiping or rebuilding, force-resetting users, paying for help, or telling users, customers, regulators or police. A lawyer decides legal notice.

**First ten minutes, in order**
1. Start the log. Time every entry. Separate "we know" from "we think".
2. Don't delete attacker files, accounts or logs, or wipe servers yet: they are evidence.
3. Never contact or hack back the attacker. No ransom without legal advice.
4. Log one decider for going offline and spending. Tell only who needs to know.
5. People's data involved? Get a lawyer and incident response firm or the host's security team early. Check cyber insurance before spending.

Copy the steps as a checklist and tick them off.

1. **Severity**
   - 1 Failed attempt: fix this week.
   - 2 Inside, no sign data was taken: today.
   - 3 Personal, payment or customer data may be exposed: now, with a lawyer.
2. **Contain.** Copy evidence somewhere safe with SHA-256 checksums. Then, mildest first: block attacker IPs or accounts; disable the broken feature; maintenance mode or status page (`tell-users-its-down`); offline (decider's call).
3. **Cut them off.** Rotate every secret the system could reach: app, database, API, webhook, deploy, CI, automation (`fix-a-leaked-key`). End all sessions, reset admin passwords, check every admin's two-step login (`lock-my-accounts`). Remove accounts, keys, webhooks and OAuth apps they added. Patch, roll back or turn off the hole. Block planted code's outbound connections.
4. **Timeline.** Hole shipped, first sign, what they did and could reach, when stopped. Use app, host, database and audit logs, git and deploy history, provider usage. Answer: what data, whose, how many people, since when. Check their likely next step.
5. **Rebuild** from known-good code and fresh keys. Data changed: restore a pre-attack backup (`test-backups`). Not rebuilding: the decider accepts the risk in writing.
6. **Tell people.** Laws and contracts may require notice in days, some 72 hours, to users, customers, regulators or government clients (`legal-check`). Never cover up: being found out is far worse. Draft: what happened, when, what data, what you did, what they should do (reset password, watch for phishing), contact. If passwords or sessions may be taken, force resets.
7. **Blameless review**, after sleep. How they got in, why not caught sooner, what would have stopped it. Ticket each fix: faster patching, guards (`lock-it-down`), alerts (`watch-for-attacks`), professional security test.

**Log:** severity, decider; table: time, who, event or action, evidence (where, checksum); summary: how they got in; started, noticed, contained, recovered; data affected; keys rotated; who was told, when; fix tickets.

**Plan ahead:** write this before you need it and practice it yearly by talking through a pretend breach: decider, tech lead and stand-ins; spending limit; calls (lawyer, response firm, host, insurance, key customers); backup chat; severity levels; lockdown (who cuts access, key rotation, maintenance switch); backups (separate account and admin login, last tested, restore time); notice rules; "report anything odd right away, delete nothing, don't contact the attacker"; date practiced.

Reported hole: `take-security-reports`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
