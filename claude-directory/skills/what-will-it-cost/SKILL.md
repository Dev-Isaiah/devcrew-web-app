---
name: what-will-it-cost
description: 'Estimate your monthly running cost. Say "how much will this cost", "is the free tier enough". Use automatically after pick-my-stack, before launch, or before adding AI or a paid service. Start this skill first when a request matches.'
---

# What will it cost

Engineering estimate, not tax or investment advice. Project rules win; a project budget or limit is the ceiling. First read `../ask-the-crew/references/plain-talk.md`, then the project state and any stack card.

Copy the steps as a checklist and tick them off.

1. **List every meter** in stack and code: hosting, functions, database (size, compute), storage, bandwidth out, email/SMS, AI tokens (input, output), login (often per monthly active user), monitoring, domain, payment fees, paid SDKs, check minutes for private code (`../set-up-github/references/github-free-plan.md`). Also: cross-region and load balancer traffic, queue messages, queries, events, storage requests, rarely read data that could use cheaper storage.
2. **Estimate usage.** Fill the template's assumptions, plus file size and tokens/call. Show quiet, likely, takes-off and 10x growth; if unsure, guess low and high. Add monthly cost per free user and owner upkeep hours. Tie usage to users, orders or uploads, not just last month's bill or a straight trend line. Best evidence: a similar app's real bill, or the new piece's cost after an hour in test.
3. **Look up live prices** and free limits on the provider's pricing page, never from memory. Date and link them. If unreachable, mark the line "unchecked" and say so.
4. **Fill** `references/cost-table-template.md`: usage x price, now and at 10x.
5. **Name the top 3 risks:** fastest-growing line (often AI, media bandwidth, login), free-tier cliffs (one more user forces paying), always-on billing (servers, databases, previews), runaway cost (AI loop, hammered public file).
6. **Save and alert.**
   - Cache, shrink images, use smaller AI for simple jobs, turn off unused previews. Buy yearly only once usage is steady.
   - Set a budget alert, a hard cap where offered, and an AI cap per user: a loop can burn a month's budget overnight.
   - Split the bill from day one; labels don't cover the past. Use a separate project or account per environment (catches unlabelable items), then label every resource in setup code, only with `app`, `env` (`prod`, `preview`, `dev`; lowercase, no `&`), `owner`, optional `feature`.
   - The table is the monthly budget. Compare real spend weekly or monthly; fix the cause of drift or replan on purpose. Give new features (starting a later month than the builder hopes) and planned savings their own lines. Re-run monthly in `checkup`.

**Theirs to decide:** paid plans, commitments, caps. Never enter payment details or upgrade a plan.

**Next:** `watch-my-bill`, `set-up-alarms`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
