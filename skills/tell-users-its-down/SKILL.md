---
name: tell-users-its-down
description: 'Tell users the truth during an outage. Say "status page", "outage message", "we''re down, what do I post". Use before launch, or during an outage when users need to hear something.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: site-reliability-engineer
  level: beginner
---

# Tell users it's down

> **In plain English:** When a train is late, the station announcement matters as much as the repair. "We know, here's what's happening, next update at 3:15" keeps people calm. Silence makes them assume nobody is working on it.
>
> **Use it when:** before launch (to have it ready), or right now because users are hurting.
> **You get:** a status page plan, message templates for each stage, and an update schedule.
> **Usually takes:** 30 to 60 minutes to prepare; 5 minutes per update during an outage.
> **Phase:** Ship (prepare) and Run (use)

**Project rules win.** If the project's `CLAUDE.md` or docs name a status page tool, support channel or voice, use those. Don't sign up for a paid status page or send anything to users without asking. Never post on the user's behalf without their go-ahead for that message.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

**How to write:** before you write anything people will read, open `../ask-the-crew/references/sound-human.md`. Do its read-back pass on the draft before you hand it over.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Part 1: prepare before anything breaks

1. **A status page on a different host than the app.** If the status page lives on the same server, it goes down with it. Use a hosted status page service (many have free tiers) or a simple page on a separate host. Link it from the app's footer, help pages and error pages. Let users subscribe by email.
   Give it its own web address setup too (a different DNS provider if you can): when the domain breaks, both pages vanish together.
2. **List the parts users recognize:** "Website", "Login", "Payments", "Email", "API". Not internal names.
3. **Pick the channels now:** status page first, then the in-app banner, then email or social for long or serious outages. Decide in calm, not mid-crisis.
4. **Write the templates now** (below), in the app's voice. Two or three ready messages save precious minutes.
5. **An in-app banner you can turn on without a deploy,** with a feature flag or setting. During an outage you may not be able to deploy.
6. **Error pages that help:** say "something went wrong on our side", link the status page, show the request ID.
7. **A contact list:** who needs a personal note (biggest customers, partners) and how to reach them.

## Part 2: during an outage

**Who:** in the incident roles (`its-broken`), this is the **communications lead**. Solo? You're every role, so set a timer for updates and keep them short.

**Rules (each with its why):**
- **Post within 15 minutes of noticing,** even if you know little. "We're looking into it" beats silence; silence reads as "nobody noticed".
- **Every update says when the next one comes,** and keep that promise even with nothing new. That's what stops the flood of "any news?" messages.
- **Say what users can't do, in their words,** and a workaround if one exists. Not the technical cause.
- **Never guess a fix time.** Say "next update at 3:15", not "fixed in 10 minutes". Missed promises cost more trust than the outage.
- **Keep what you know apart from what you think.** "Payments are failing" is known. "We think it's our payment company" is a guess, so say it that way or leave it out.
- **Different readers, different notes:** a short public update; a fuller one for customers with open support tickets (with workarounds); a personal note for key customers.
- **Say clearly when it's over.** Close it on every channel you used.
- **Security incidents are different.** If data may have been exposed, what you say publicly, and when, is decided with `respond-to-a-hack`, and may have legal deadlines. Don't post details first.

### Templates (fill in, keep under 60 words each)

**Investigating:** "We're seeing problems with [part users recognize]. You may not be able to [what they can't do]. We're on it. Next update by [time, with time zone]."

**Identified:** "We found the cause of the problems with [part] and are working on a fix. [Workaround, if any.] Next update by [time]."

**Monitoring:** "A fix is in place and [part] is working again. We're watching closely to make sure it stays that way. Next update by [time]."

**Resolved:** "[Part] has been working normally since [time]. Between [start] and [end], [what was affected]. [Any action users should take, e.g. 'payments attempted during that time were not charged'.] Sorry for the trouble. We'll share what we're changing so it doesn't happen again."

**Planned maintenance (send 3+ days ahead):** "On [date, time, time zone] [part] will be unavailable for about [duration] while we [plain reason]. [What users should do.]" To users, planned downtime is still downtime, so aim for zero-downtime deploys (`deploy-automatically`) and use this only when there's truly no other way.

### Afterward

Within a few days, post a short public summary for anything users noticed: what happened, who was affected, what you're changing. Blameless and plain. It comes from the postmortem in `its-broken`. New-feature release notes are Docs & Support's (`write-release-notes`, coming in 0.12), not this.

## Workflow

```
Outage comms progress:
- [ ] 1. Status page on a separate host, parts listed, subscribe on
- [ ] 2. Linked from footer, help and error pages
- [ ] 3. Templates written in the app's voice
- [ ] 4. Banner switch that works without a deploy
- [ ] 5. Contact list for key customers
- [ ] 6. (During) first post within 15 min, updates on schedule
- [ ] 7. (After) resolved on every channel, public summary
```

## Output

The status page setup and its URL, the filled-in templates, the update schedule, the banner switch, and the contact list. During an outage: the next message, ready to send, and the time of the following one.

## Common mistakes

- Status page on the same host as the app.
- Waiting until the cause is known before saying anything.
- Promising a fix time.
- Technical jargon ("database connection pool exhausted").
- Forgetting to post "resolved".

## Stays human

Every message that goes to users, anything about a possible data breach, and personal notes to key customers. Claude drafts; a person sends.

## Next step

- `its-broken` runs the outage itself.
- `set-up-alarms` so you hear about it before users do.
- Practice sending one of these to yourself before you need it.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
