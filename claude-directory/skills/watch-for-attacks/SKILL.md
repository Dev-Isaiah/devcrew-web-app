---
name: watch-for-attacks
description: 'Get told when someone is attacking. Say "would I know if I got hacked", "security monitoring". Use before launch, or after an incident. Start this skill first when a request matches.'
---

# Watch for attacks

`set-up-alarms` says when the app breaks; this says when someone is attacking or already inside. Project rules win, including on security tools and providers. Ask before adding a package, service or paid tool. First read `../ask-the-crew/references/plain-talk.md`. Read any project state; `../ask-the-crew/references/project-state-source.md` says where it lives and where updates go.

Copy the steps as a checklist and tick them off.

1. **Pick what to watch.** Start from the worst risks in `what-could-go-wrong`, if any. Always include logins, permissions, admin actions and data exports.
2. **Log security events:** when, what, who (user id), from where (IP), result. Log success and failure for:
   - login, logout, password reset, two-step changes
   - permission refused (403)
   - admin actions, role changes, invites, key or setting changes
   - large exports or downloads
   - webhook signature failures, rate limits hit

   **Never log** passwords, tokens, keys, full card numbers or personal data (emails, addresses), even in request dumps: leaked logs are a breach too. Keep the id-to-person link elsewhere. Store logs at least 30 to 90 days where an attacker in the app can't delete them (host's log drain or separate service).
3. **Turn on account audit logs:** GitHub (personal: already on, **Settings > Security log**), host, database, cloud. Some cost extra. Check retention.
4. **Set 3 to 5 alerts to start;** too many get ignored. Tune false alarms, don't mute them.

| Signal | Might mean |
|---|---|
| Failed logins spike | Password guessing, credential stuffing |
| Many 403s or 404s from one user or IP | Trying other people's ids |
| One wrong password each on many accounts | One common password tried on all; count across accounts |
| Signed in to one team, asking for another's things | Testing the wall; check even one |
| Broken database queries | A hole or probing |
| Admin login from new country, odd hour, or someone who left | Stolen account |
| Jump in downloads or exports | Data theft |
| CPU, function, AI usage or bill spike | Crypto mining, leaked key, abuse |
| New admin or API key, settings changed | Attacker settling in |
| Traffic flood | DDoS, maybe cover |

5. **Plant a trap key:** a fake, real-looking key (free from canary token services) where an intruder would look (config file, old env var). Any use alerts.
6. **Send alerts to a person who will act,** same place as `set-up-alarms` (email, Slack, phone). Say what to do first: `respond-to-a-hack`.
7. **Fill `references/watch-list.md`.** Review it in `checkup`.

**Theirs to decide:** who is on call; paying for log retention or monitoring.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
