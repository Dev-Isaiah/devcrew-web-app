---
name: what-matters-most
description: 'Pick the 3 things your app must get right. Say "what should I optimize for", "does it need to scale". Use automatically at the start of a new app, or before pick-my-stack or organize-the-code.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: software-architect
  level: basic
---

# What matters most

> **In plain English:** Before choosing tools, decide the 3 things your app must be great at. A food truck and a five-star restaurant both cook food, but one is built for speed and low cost and the other for the experience. If you try to be both, you get neither.
>
> **Use it when:** starting an app, before picking tools, or before a big rebuild.
> **You get:** a one-page card with your top 3 qualities, each as a number you can check.
> **Usually takes:** 20 to 40 minutes.
> **Phase:** Plan

**Project rules win.** If the project's `CLAUDE.md` or docs already list quality goals or targets, start from those.

**Project state:** Read the project state first, if the project has one (`../ask-the-crew/references/project-state-source.md`). When done, record the top 3 under decided.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## When to use

- A new app, before `pick-my-stack` or `organize-the-code`.
- Someone asks "does it need to scale?" and nobody knows.
- Before a big rewrite, to check the new plan aims at the right things.

Skip it for a weekend prototype you'll throw away. Say so, and pick "cheap and quick to change" as the only goal.

## Workflow

```
What matters most progress:
- [ ] 1 Collected goals, users and limits
- [ ] 2 Translated goals into qualities
- [ ] 3 Added the hidden ones
- [ ] 4 Cut to at most 7, then picked the top 3
- [ ] 5 Turned each top quality into a number
- [ ] 6 Wrote the trade-offs and filled the card
```

### 1. Collect goals, users and limits

Ask, or read from `new-project` and `explain-my-idea` output:
- Who uses it, how many now, how many in a year? Mostly on phones or on computers?
- What would make the business fail? (Late launch, an outage, a data leak, a big bill?)
- Budget, deadline, and who builds it (one person, two?).

### 2. Translate goals into qualities

People say business words. Turn them into qualities:

| They say | Quality it points to |
|---|---|
| "Launch fast", "try things quickly" | Easy to change, easy to test, easy to ship |
| "Small budget" | Simple, cheap to run |
| "Users must love it" | Fast, always up, recovers well |
| "Big launch day", "ticket drop", "lunch rush" | Handles bursts |
| "Millions one day" | Handles growth (scale) |
| "Health, money, kids' data" | Private, secure, auditable |
| "Field workers", "planes", "bad signal" | Works offline |

Watch for "agility" or "user happiness": these bundle several qualities. Break them apart.

Do the same with "reliable": it can mean *it's up*, *the numbers are right*, or *the steps work in order*. Which one?

### 3. Add the hidden ones

Some needs never get said. Think about how real people behave: students sign up in the last 10 minutes, restaurants get orders at noon. If an outside service (maps, payments, AI) goes down, should the app fail or carry on with less? Usually carry on.

Always look at three quiet ones: is it safe, is it up, is it easy to change? Then ask: **"What would most easily make this fail?"** That answer is usually one of your three.

### 4. Cut to 7, then pick 3

List at most 7 candidates. Then ask: "If we had to drop one, which?" Repeat until 3 remain. These 3 drive every later choice. The rest are still wanted, just not at the cost of the top 3.

Trying to be great at everything is the classic failure: each extra quality adds complexity before you write a single feature.

### 5. Make each one a number

A quality you can't check is a wish. Rewrite each top quality as a target:

| Vague | Checkable |
|---|---|
| Fast | Main screen loads in under 2 seconds on a mid-range phone |
| Always up | Down less than 4 hours a month |
| Cheap | Hosting under $50 a month up to 1,000 users |
| Handles bursts | 500 sign-ups in 10 minutes without errors |

What "always up" really means: 99% is about 7 hours down a month, 99.9% about 44 minutes, 99.99% about 4 minutes. Each extra nine costs a lot more.

Tie each number to a real need, or drop it. Then ask **which part** needs it: checkout may need 99.9% while the reports page doesn't. For money and bookings, **right beats up to date**: a slow number fixes itself, a wrong one stays wrong.

Turn the hardest one into a check you can run (a test, a timer, a monthly look). Where a need is easy, keep that part simple on purpose.

### 6. Trade-offs

Some qualities fight: heavy security slows things down; offline makes data sync harder; cheap limits uptime. Write one line per clash saying which wins. Every choice costs something; if you can't see the cost, look harder.

## Output

The filled `references/what-matters-card.md`. Save it next to the decision records (`save-a-decision` folder or tracker), and put the top 3 in the project state.

## Common mistakes

- **Picking everything.** "All of them" means none of them.
- **Copying big tech.** Netflix's needs are not yours. Most new apps need simple, cheap, easy to change.
- **No numbers.** "Fast" can't be tested; "under 2 seconds" can.
- **Never revisiting.** Re-run when users, money or platforms change a lot.

## Stays human

- The final top 3. Claude proposes; the person decides.
- Any target that costs money (uptime, backups across regions).

## Next step

- Pick the tools → `pick-my-stack`. Lay out the code → `organize-the-code`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
