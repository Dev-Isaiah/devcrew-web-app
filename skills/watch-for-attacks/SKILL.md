---
name: watch-for-attacks
description: 'Get told when someone is attacking. Say "would I know if I got hacked", "security monitoring". Use before launch, or after an incident.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: incident-responder
  level: intermediate
---

# Watch for attacks

> **In plain English:** Burglar alarms, not just smoke detectors. `set-up-alarms` tells you when the app breaks; this tells you when someone is trying the doors, and when someone who shouldn't be is already walking around inside.
>
> **Use it when:** before launch, and after any security scare.
> **You get:** security events logged safely, a short list of alerts that go to a real person, and a trap key (`references/watch-list.md`).
> **Usually takes:** 1 to 3 hours.
> **Phase:** Ship and Live (Lock 3)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Don't add a package, service or paid tool without asking. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Why this matters

Breaches are found, on average, months after they start, and the faster they're found the less they cost. Most small apps have no security logging at all, so after an attack nobody can say what was taken. Logging is also how you prove to customers and government buyers that you'd notice.

## Workflow

Copy this checklist into the response and tick it off:

```
Watch for attacks progress:
- [ ] 1. Pick what to watch from the threat model
- [ ] 2. Log security events safely
- [ ] 3. Turn on account audit logs
- [ ] 4. Set a few alerts that matter
- [ ] 5. Plant a trap key
- [ ] 6. Make sure a person sees alerts
- [ ] 7. Write the watch list
```

### 1. What to watch

Start from `what-could-go-wrong` if there is one: the worst risks there decide what to log. Always include logins, permissions, admin actions, and data exports.

### 2. Log security events

Each event records **when, what, who (user id), from where (IP), and the result**. Log both success and failure for:
- login, logout, failed login, password reset, two-step login changes
- permission refused (403s), especially repeated ones (someone trying ids)
- admin actions, role changes, invites, key or setting changes
- large exports or downloads
- webhook signature failures, rate limits hit

**Never log** passwords, tokens, keys, full card numbers, or personal data like emails and addresses; use the user id and keep the id-to-person link elsewhere. Logs are often less protected than the database, and leaked logs are a breach too. Keep logs where an attacker who gets into the app can't delete them (the host's log drain or a separate service), for at least 30 to 90 days.

### 3. Account audit logs

Turn on audit logs at GitHub (a personal account has one already, under **Settings → Security log**), the host, the database, and cloud accounts; some need turning on and some cost extra. Check retention. These show who changed settings or keys.

### 4. A few alerts that matter

| Signal | Might mean |
|---|---|
| Spike in failed logins | Password guessing or credential stuffing |
| Many 403s or 404s from one user or IP | Someone trying other people's ids |
| One wrong password each on many accounts | Someone trying one common password on everybody. Counting per account never sees it; count across all accounts |
| Signed in to one team, asking for another team's things (apps with teams) | Someone testing the wall. Should be zero, so one is worth a look |
| Database complaining about broken queries | A hole, or someone poking at one |
| Admin login from a new country or at an odd hour, or by someone who left | Stolen account |
| Big jump in data downloaded or exported | Data theft |
| CPU, function or AI usage spike, or bill spike | Crypto mining, a leaked key, abuse |
| New admin, new API key, settings changed | Attacker making themselves at home |
| Flood of traffic | DDoS, maybe cover for something else |

Start with 3 to 5 alerts. Too many alarms and people learn to ignore them, which is how big breaches have been missed. Tune false alarms instead of muting them.

### 5. Trap key (honeytoken)

Create a fake-but-real-looking key (canary tokens services make these for free) and leave it where an intruder would look (a config file, an old env var). It does nothing except alert you when someone tries it. Almost no false alarms.

### 6. A person sees it

Alerts go to the same place as `set-up-alarms` (email, Slack, phone), to someone who will act. Say what to do first: `respond-to-a-hack`.

### 7. Watch list

Fill `references/watch-list.md`. Review it in `checkup`.

## Common mistakes

- **Logging passwords or tokens** in request dumps.
- **Logs the attacker can delete.**
- **Alerts to an inbox nobody reads.**
- **Dozens of noisy alerts** nobody trusts.

## Stays human

- Who is on call for security alerts.
- Paying for log retention or a security monitoring service.

## Next step

- An alert fires → `respond-to-a-hack`.
- Uptime and errors → `set-up-alarms`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
