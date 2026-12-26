---
name: watch-my-bill
description: 'Stop surprise bills. Say "why is my bill so high", "spend limit", "budget alert". Use before launch, after a surprise bill, or when adding an AI feature or any pay-per-use service.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: platform-engineer
  level: beginner
---

# Watch my bill

> **In plain English:** A phone plan with a spending cap means a kid's game can't cost you $3,000 overnight. Cloud services are usually pay-as-you-go with **no** cap unless you set one. This skill sets the alerts and caps, and clears out the lights left on in empty rooms.
>
> **Use it when:** before launch, after a scary bill, or when adding anything you pay for by use.
> **You get:** a bill map, alerts and caps set, and a cleanup list with what each saves.
> **Usually takes:** 30 to 60 minutes the first time; 10 minutes a month after.
> **Phase:** Ship, then monthly in Maintain

**Project rules win.** If the project's `CLAUDE.md` or docs set budgets or name billing owners, use those. Don't change a plan, buy credits, or delete anything without asking: deleting can lose data and changing plans can cost money. Claude never enters payment details.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## The one fact to remember

You pay for what you **set up**, not for what you **use**. A database nobody queries still bills every hour. And most usage-based services will happily keep charging through a bug or an attack unless you've told them to stop.

## Workflow

```
Bill watch progress:
- [ ] 1. Bill map: every service that can charge money
- [ ] 2. For each: what drives the cost, current monthly spend
- [ ] 3. Alerts at 50%, 75%, 100% of a budget
- [ ] 4. Hard caps where an outage beats a big bill
- [ ] 5. AI and per-call APIs: their own limits
- [ ] 6. Cleanup: forgotten and oversized things
- [ ] 7. Monthly look booked (in checkup)
```

### 1-2. The bill map

One table: service, plan, what you're charged for (requests, compute time, storage, emails, AI tokens, seats), last month's cost, alert set (yes/no), cap set (yes/no), who gets the alert. Include the small ones: domain renewals, email sending, error tracking, the status page. Pull numbers from each provider's billing page, not memory.

### 3. Alerts
**Look at the three biggest lines first.** They are usually most of the bill. Then divide: cost per user, or per order. A bill that grows with your users is fine; one that grows faster isn't.

**Apps with plans:** check that your cheapest plan isn't the one that costs you most to serve. It happens quietly when light payers are heavy users. A rough share of the biggest line per customer is enough to see it.

Set a monthly budget per service with alerts at 50%, 75% and 100%, going to an email and phone someone actually reads. Turn on the provider's **anomaly alerts** (unusual spend compared with your normal pattern) wherever they exist. If they aren't on, turn them on now.

### 4. Hard caps: a decision, not a default

A cap trades a big bill for an outage. Decide per service:
- **Side project or pre-revenue:** cap it. Downtime is cheaper than a $5,000 surprise.
- **Paying customers:** alert at a sensible level, cap well above normal (several times your usual month), so a real traffic spike doesn't take you down but a runaway bug still stops.

**Vercel example (Spend Management, checked live 2026-12-14):** Pro and Enterprise only. Budgets for the team, one project, or one product; alerts at 50/75/100% by web and email, SMS at 100%, optional webhook. **A budget alone does not stop spending**: you must turn on "Pause production deployments" on a team or project budget. Checks run every few minutes, so set the budget below your true maximum. While paused, visitors get a 503 error, builds are blocked, storage keeps billing, and each project must be resumed by hand (raising the budget doesn't unpause). Command line: `vercel billing budgets`. **Vercel Hobby (free) plan (checked live 2026-12-14):** no Spend Management and no bill, because there's nothing to pay. If you go over a free limit, that feature usually **stops for 30 days** (Web Analytics pauses for 7). Monthly free amounts include 100 GB Fast Data Transfer, 1,000,000 CDN requests, 1,000,000 function invocations, 4 CPU-hours Active CPU, 360 GB-hours memory and 5,000 image transformations. Other Hobby limits that bite small teams: no team members, runtime logs kept 1 hour, rollback only to the previous deployment, 100 deployments a day. A real business with real users usually needs Pro: plan the upgrade ($20 per developer seat per month, viewers free) before launch, not after an outage. Re-check numbers on vercel.com/docs/plans/hobby; they change.

**GitHub example (checked live 2026-12-26):** no card on a free account means no bill: checks on private repos stop when the month's $12 of machine time is used up. With a card, you pay for the extra. **Settings → Billing and licensing → Budgets and alerts:** make an Actions budget and tick **Stop usage when budget limit is reached**. Without that tick it only emails you, at 75%, 90% and 100%. Using less: `../run-tests-automatically/references/free-minutes.md`.

For every other provider, read its current billing docs for budgets and caps; don't assume they exist.

### 5. AI and per-call APIs

These can spike fastest: a loop calling a model, or an attacker using your chat box as free AI.
- Set a monthly limit in the provider's console (most AI providers and gateways have one; on Vercel, AI Gateway budgets are separate from Spend Management, which can't block AI Gateway spend).
- Per-user rate limits in the app (`stop-bots-and-spam`, `guard-my-ai`).
- Log tokens or cost per request so a spike points at a user or feature.
- **Three cheap ways to cut an AI bill:** try a smaller model on the simple jobs, send a short summary of old chat instead of all of it, and keep the part that never changes (rules, tools) at the front so the provider can reuse it.

### 6. Cleanup

Usual suspects in a small app:
- Old preview or test databases, branches and storage buckets.
- Disks, snapshots and reserved IP addresses left after a server was deleted.
- Data kept forever in the expensive storage tier; move old files to cheaper storage with a retention rule.
- Test environments running nights and weekends (off for ~70% of the week if nobody uses them).
- Seats for people who left (also a security issue: `lock-my-accounts`).
- Bigger plans or machine sizes than needed. Don't shrink from averages alone: a 20% average can hide a 90% spike. Look at peaks, memory and disk too, and try the smaller size on a non-production copy first.

Rules: check when a thing was last used before deleting; snapshot first if unsure (snapshots are cheap and restorable); skip savings smaller than the time they'd take. Spare capacity kept on purpose for recovery isn't waste; write down why.

### 7. Monthly look

Ten minutes in `checkup`: this month vs last, top three costs, anything new on the map, anomaly alerts closed out with a one-line note.
Also ask: do any checks run every minute that could run every hour? Is there a service on the bill nobody recognizes? For yearly deals, work out the month where they start to pay off, and only sign if you're sure to be there.

## Output

The bill map table, the alerts and caps set (and where), the cleanup list with expected monthly savings, and the decisions taken (cap or not, per service).

## Common mistakes

- Thinking a budget is a cap.
- Alerts going to an inbox nobody reads.
- No limit on an AI API exposed to the public.
- Deleting an "unused" volume that turns out to be the only copy.
- Optimizing a $3 line while a $300 one goes unread.
- Forgetting your own time. A saving has to be bigger than the hours it takes, this year.

## Stays human

Plan changes, payment details, deleting anything that holds data, and the cap-or-not decision for production.

## Next step

- `what-will-it-cost` before adding a big new service.
- `checkup` runs the monthly look.
- `test-backups` before deleting anything that might be a backup.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
