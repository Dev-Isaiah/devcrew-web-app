---
name: pick-my-stack
description: 'Pick the tools to build with. Say "what should I build this with", "which framework", "Supabase or Firebase". Use automatically for any question about tools, database or hosting, even if the plan already names some.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: software-architect
  level: basic
---

# Pick my stack

> **In plain English:** Choose the tools you'll build with, the way you'd pick a car: not the fastest one in the showroom, but the one that fits your trips, your budget and the roads you know. Boring, well-supported tools win for small teams.
>
> **Use it when:** starting a web app, or thinking about changing a big part of one.
> **You get:** a one-page stack card and a saved decision record.
> **Usually takes:** 30 to 60 minutes.
> **Phase:** Plan

**Project rules win.** If the project already has a stack, or `CLAUDE.md` names one, don't replace it. Only fill gaps, and flag real problems. Tools that Claude only suggested in a plan, with no saved decision, don't count: run the full workflow.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`). Read the "what matters most" card if it exists. If it doesn't, run `what-matters-most` first or ask for the top 3 in one question.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**Check, don't recall.** Frameworks, prices and free tiers change every few months. Before recommending a specific tool or version, look up its current docs (Context7 or the official site) and say what you checked.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Workflow

```
Stack progress:
- [ ] 1 Read the top 3 qualities, who uses it where, skills and budget
- [ ] 2 Split the app into build vs rent
- [ ] 3 Picked the kind of website
- [ ] 4 Picked each layer with a runner-up
- [ ] 5 Checked the picks against the top 3
- [ ] 6 Filled the stack card and saved the decision
```

### 1. Inputs

Top 3 qualities, who uses it on phones and who on computers, what the builder already knows, monthly budget, deadline.

### 2. Build vs rent

Sort every part of the app into three piles:

| Pile | What it is | What to do |
|---|---|---|
| Your special sauce | What makes your app different | Build it yourself, carefully |
| Simple support | Forms, lists, settings, admin screens | Build it simply, no cleverness |
| Same for everyone | Login, payments, email, file storage, search, maps, AI models | Rent a well-known service. Never build your own login or payments |

### 3. Kind of website

DevCrew builds web apps: one website that works on phones and computers.

| Situation | Usual best fit |
|---|---|
| Mostly pages to read (shop window, blog, docs) | A static site: pages made ahead of time. Fast, cheap, little to break |
| Pages people find on Google, plus accounts and saved data | A full-stack web framework that builds pages on the server |
| A tool behind a login (dashboard, editor, back office) | The same full-stack framework, or a single-page app with a separate API |
| Must open with no internet, send alerts, or have a home screen icon | Any of the above, plus the browser's own features for it (`fit-every-screen`) |

**They ask for a phone or desktop app?** Say in one line that DevCrew is for web apps, and that a website can use the camera, work offline, send alerts and sit on the home screen. Then ask what they need that a website can't do. Real reasons exist, such as being listed in the App Store, Bluetooth on an iPhone, or tracking location in the background. If they have one, say this plugin doesn't cover building that part. Still help with the server, data and login it will need.

### 4. Pick each layer

For each layer, name a pick and a runner-up, and say in one line why the runner-up lost:

- Language and frontend framework
- Backend (your own server, serverless functions, or a hosted backend service)
- Database (default: a relational database such as Postgres, unless you have a clear reason not to)
- Hosting
- Login, payments, email, file storage (from the rent pile)

Tie-breakers, in order: (1) fits the top 3, (2) the builder already knows it, (3) big community, good docs, many years old, (4) easy to leave later, (5) cost.

Treat lock-in as a trade-off, not a sin: a hosted backend saves weeks now and costs effort to leave later. Write that cost down. A short written plan for how you'd move is worth more than using only tools that run anywhere.

**Trying a tool before choosing it?** First write what success looks like in your own words. Then try it on the hardest real part of your app, with a realistic amount of data, for a set time. Ask someone your size what they really pay. Can't agree between two? Build the same small thing in both.

**Fewer services than people building.** One app and one database until numbers say otherwise. A young database is two risks at once: your app and theirs.

### 5. Check against the top 3

For each top quality, say how the stack supports it, or where it is weak and what covers the gap.

### 6. Save

Fill `references/stack-card.md`. Then record the stack as one decision with `save-a-decision` (options = the runners-up). Stacks are hard to change later, so this one deserves a record. If the project state lists the tools as an open decision, mark it decided. Then stop: don't start building.

Keep a short tools list from now on: use, use with care, don't use, each with a reason and a date.

## Common mistakes

- **Picking what is trending.** New tools have thin docs and few answers when stuck.
- **Raw cloud on day one.** Start on a ready-made host. Move only for a clear reason: a big bill, a customer's rules, or an uptime promise it can't keep.
- **Too many tools.** Every extra service is one more bill, login and outage.
- **Building generic parts.** Home-made login is the most common security hole in small apps.
- **Building a phone app because it feels more real.** A good website reaches everyone from one link, with no store review.

## Stays human

- The final pick, and any paid plan.
- Leaving a tool the team already uses.

## Next step

- More than one kind of user → `plan-permissions`. Say: "Who can see what?" Otherwise → `plan-the-build`. Say: "Break this down into small tasks."
- Draw the parts → `draw-the-app`. Lay out the folders → `organize-the-code`. Check the bill → `what-will-it-cost`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
