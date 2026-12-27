---
name: tell-users-its-down
description: 'Tell users the truth during an outage. Say "status page", "outage message", "we''re down, what do I post". Use before launch, or during an outage when users need to hear something. Start this skill first when a request matches.'
---

# Tell users it's down

You draft; a person sends. Never post anything, even personal notes or breach news, without their go-ahead for that message. Ask before paying for a status page. Project rules win (tool, channel, voice). First read `../ask-the-crew/references/plain-talk.md` and the project state. Check drafts against `../ask-the-crew/references/sound-human.md`.

Copy the steps as a checklist and tick them off.

## Before launch
1. Status page on a different host (and DNS provider, if possible) from the app, or both go down. Turn on email subscribe. Link it from footer and help.
2. List parts by names users know.
3. Channels: status page, then in-app banner, then email or social for long or serious outages.
4. Templates in the app's voice.
5. Banner switch that works when you can't deploy.
6. Error pages: "something went wrong on our side", status page link, request ID.
7. Contact details for biggest customers and partners.

## During
You're communications lead in `its-broken`. If solo, set an update timer.
- Data may be exposed: use `respond-to-a-hack` before posting details (legal deadlines may apply).
- Post within 15 minutes of noticing, cause known or not. Silence reads as "nobody noticed".
- Give the next update's time and keep it, even with no news.
- Say what users can't do, in their words, and any workaround. No technical cause.
- Never guess a fix time: missed promises cost more trust than outages. Label or omit other guesses.
- Keep public posts short, ticket replies fuller with workarounds, key customers' notes personal.
- Post "resolved" on every channel used.

## Templates (under 60 words each)
Investigating: "We're seeing problems with [part]. You may not be able to [what they can't do]. We're on it. Next update by [time, time zone]."

Identified: "We found the cause of the problems with [part] and are working on a fix. [Workaround, if any.] Next update by [time]."

Monitoring: "A fix is in place and [part] is working again. We're watching closely to make sure it stays that way. Next update by [time]."

Resolved: "[Part] has been working normally since [time]. Between [start] and [end], [what was affected]. [Any action users should take.] Sorry for the trouble. We'll share what we're changing so it doesn't happen again."

Maintenance: "On [date, time, time zone] [part] will be unavailable for about [duration] while we [plain reason]. [What users should do.]" Send 3+ days ahead, only if `deploy-automatically` can't avoid downtime.

## After
If users noticed, draft a short blameless public summary within a few days from the `its-broken` postmortem: what happened, who was affected, what's changing. Release notes: `write-release-notes` (coming in 0.12).

Output: status page URL and setup, templates, update schedule, banner switch, contact list; in an outage, the next message and when the one after is due.

Next: `set-up-alarms`, to hear before users do. Send yourself a practice update.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
