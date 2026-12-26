---
name: what-will-it-cost
description: 'Estimate your monthly running cost. Say "how much will this cost", "is the free tier enough". Use automatically after pick-my-stack, before launch, or before adding AI or a paid service.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: cloud-solution-architect
  level: intermediate
---

# What will it cost

> **In plain English:** Your cloud bill works like a utility bill: you pay for how much you use times the price per unit, and you pay while things are switched on, used or not. Estimate it before the first bill surprises you, and know which meter spins fastest when users grow.
>
> **Use it when:** after picking tools, before launch, before adding AI, or when a bill jumps.
> **You get:** a cost table now and at 10x users, the top 3 risks, and ways to save.
> **Usually takes:** 30 to 60 minutes.
> **Phase:** Plan, Ship, Maintain

**Project rules win.** If the project has a budget or cost limits, use them as the ceiling.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`). Read the stack card if it exists.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**Prices must be looked up live, every time.** Open each provider's current pricing page, note the date, and link it. Never quote a price from memory. If a page can't be reached, mark that line "unchecked" and say so.

**Not financial advice.** This is an engineering estimate of running costs, not tax or investment advice.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Workflow

```
Cost progress:
- [ ] 1 Listed every paid thing (from the stack and the code)
- [ ] 2 Estimated usage now and at 10x
- [ ] 3 Looked up live prices and free-tier limits
- [ ] 4 Filled the table: usage x price, now and 10x
- [ ] 5 Named the top 3 risks and free-tier cliffs
- [ ] 6 Ways to save, and budget alerts
```

### 1. List every meter

Hosting and functions, database (size and compute), file storage, bandwidth out, email and SMS, AI model calls (input and output tokens), login service (often priced per monthly active user), monitoring, domain, payment fees, any paid SDKs, and machine time for your checks if the code is private (`../set-up-github/references/github-free-plan.md` has the free amounts).

### 2. Usage

Write the assumptions plainly: users per month, actions per user, average file size, AI calls per user and tokens per call. Then multiply by 10 for the growth column. If unsure, give a low and high guess.
**Three columns, not one:** quiet, likely, and if it takes off. Add two lines people forget: what one **free** user costs you a month, and your own hours to look after it.

Tie usage to a business number (users, orders, uploads), not just last month's bill: "costs grow with active users" predicts far better than "same as last month" or a straight trend line, and lets the owner say "a marketing push doubles signups, so double these lines".

The easy-to-miss meters, which calculators only count if you type them in:
- Data leaving the provider or crossing regions; traffic through load balancers.
- Counts of things: function runs, queue messages, database queries, events.
- Storage requests (each file read) and how much data could move to cheaper "rarely read" storage.

Two better guesses than a calculator: copy the real bill of a similar app you already run, or deploy the new piece to a test environment for an hour and read what it cost.

### 3. Live prices

Look up each price and the free-tier limit on the provider's own pricing page. Note the date.

### 4. The table

Each line = usage x price. Fill `references/cost-table-template.md`. Show the monthly total now and at 10x.

### 5. Risks

- **Fastest-growing line.** Often AI calls, bandwidth for images and video, or per-user login pricing.
- **Free-tier cliffs.** Where one more user jumps you to a paid plan.
- **Pay-while-on.** Servers, databases and preview environments left running bill all month.
- **Runaway cost.** A loop calling an AI model, or a public file link being hammered.

### 6. Save and alert

- Use less: cache results, shrink images, pick smaller AI models for simple jobs, turn off unused previews.
- Pay less per unit: yearly plans only once usage is steady.
- Set a budget alert and a hard cap where the provider offers one. Cap AI spend per user.
- **Split the bill from day one.** Labels (tags) aren't applied to the past, so a month without them is a month you can't explain. Easiest first: a separate project or account per environment (production vs preview/test), so test spend never hides in production. Then a few labels on every resource, no more: `app`, `env` (`prod`, `preview`, `dev`, one spelling, lowercase, no `&`), `owner`, and `feature` if useful. Put them in the setup code (Terraform, config files), not by hand. Some items can't be labeled; the separate projects catch those.
- **Plan ahead, then compare.** Keep the table as the monthly budget, and check real spend against it each week or month. If reality drifts, decide: fix the cause, or update the plan on purpose. New features go in as their own lines, with a later start month than the builder hopes (launch dates slip). Planned savings come out as their own lines too.
- Re-run monthly in `checkup`.

## Common mistakes

- **Prices from memory.** They change; look them up.
- **Forgetting bandwidth and AI tokens.** Usually the biggest surprise.
- **No alert.** A bad loop can spend a month's budget overnight.
- **Labeling later.** Labels don't go backwards; months of spend stay unexplained.
- **One-time estimate.** Spend changes weekly; a plan nobody re-checks is wrong by mid-year.

## Stays human

- Choosing paid plans, commitments and caps. Claude never enters payment details or upgrades a plan.

## Next step

- Spend limits → `watch-my-bill`. Alerts → `set-up-alarms`. Monthly review → `checkup`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
