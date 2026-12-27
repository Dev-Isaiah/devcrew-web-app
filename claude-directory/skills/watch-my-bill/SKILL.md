---
name: watch-my-bill
description: 'Stop surprise bills. Say "why is my bill so high", "spend limit", "budget alert". Use before launch, after a surprise bill, or when adding an AI feature or any pay-per-use service. Start this skill first when a request matches.'
---

# Watch my bill

Project rules win, including budgets and billing owners. First read `../ask-the-crew/references/plain-talk.md` and the project state.

**Never** enter payment details. Ask before changing plans, buying credits, deleting anything or capping production: their choice, and it can cost money or data.

Copy the steps as a checklist and tick them off.

1. **Bill map.** Table from billing pages, not memory: service, plan, charged for, last month's cost, alert, cap, alert recipient. Include domains, email, error tracking, status page.
2. **Three biggest lines first.** Find cost per user or order; growing faster than users is bad. Check the cheapest paid plan isn't the costliest to serve.
3. **Alerts.** Per service: monthly budget, anomaly alerts, and alerts at 50%, 75%, 100% to an email and phone someone reads.
4. **Caps, per service.** A budget is not a cap; a cap trades a big bill for an outage. Side project or pre-revenue: cap. Paying customers: alert, then cap at several times a usual month. Check current docs that caps exist.
5. **AI and per-call APIs** spike fastest. Set a monthly limit at the provider and per-user rate limits (`stop-bots-and-spam`, `guard-my-ai`). Log tokens or cost per request by user and feature. To save: smaller models, shorter history, cached fixed rules and tools.
6. **Cleanup.** Old preview/test databases, branches, buckets; leftover disks, snapshots, IPs; old files in costly storage (move to cheaper storage with a retention rule); test environments on nights and weekends; leavers' seats (`lock-my-accounts`); oversized plans (check peaks, memory and disk, not averages; try smaller outside production).
   Check last use before deleting. If unsure, snapshot first: it may be the only copy. Possible backup: `test-backups` first. Keep recovery capacity and note why. Skip savings worth less than the time they take this year.
7. **Monthly**, in `checkup`: this month vs last, top three, new or unknown services, anomaly alerts closed with a note, every-minute checks that could be hourly. Sign yearly deals only if sure to stay past break-even.

**Vercel** (checked 2026-12-14; re-check vercel.com/docs/plans/hobby)
- Pro/Enterprise: Spend Management, `vercel billing budgets`. Alerts: web, email, SMS at 100%, optional webhook. Only "Pause production deployments" on a team or project budget stops spending. Checks lag minutes, so set it below your real limit. Paused: visitors get 503, builds stop, storage bills; resume each project by hand (raising the budget doesn't). Budget AI Gateway separately; this can't block it.
- Hobby: no bill; over a limit, the feature usually stops 30 days (Web Analytics 7). Monthly: 100 GB transfer, 1M CDN requests, 1M function calls, 4 CPU-hours, 360 GB-hours memory, 5,000 image transformations. No team members, 1-hour logs, one-step rollback, 100 deployments/day. Real business: Pro before launch ($20/developer seat/month, viewers free).

**GitHub** (checked 2026-12-26): no card, no bill; private-repo checks stop after $12/month of use. With a card: Settings > Billing and licensing > Budgets and alerts > Actions budget, tick **Stop usage when budget limit is reached**, or it only emails at 75%, 90%, 100%. Use less: `../run-tests-automatically/references/free-minutes.md`.

**Report:** bill map, alerts and caps set (and where), cap decisions, cleanup list with monthly savings.

**Next:** `what-will-it-cost` before a big new service.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
