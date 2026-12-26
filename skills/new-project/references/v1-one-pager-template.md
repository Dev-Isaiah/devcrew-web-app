# v1 one-pager template

Save as `docs/v1.md`. One page. Plain words. The picture version for the owner is `docs/plan.html` (see the plan-the-build skill's `references/plan-page.md`); keep the two in step. If a section needs more than a few lines, it's probably two sections, or detail that belongs in a ticket.

---

```markdown
# <Product name>: v1

Last updated: YYYY-MM-DD by <names>
Status: Draft | Agreed (by <names>, YYYY-MM-DD)

## The problem
<!-- 2 to 4 sentences. What's painful today, for whom, with one real example. -->

## Who it's for
<!-- A specific kind of person. "Owners of small detailing shops who book jobs by text",
     not "small businesses". If there are two kinds of user, name the one v1 is for first. -->

## What they do today
<!-- The workaround v1 has to beat: spreadsheet, competitor, pen and paper, nothing.
     v1 only has to be clearly better than this, not perfect. -->

## Where people use it
<!-- One line. It's a website: say who mostly uses it on a phone and who on a computer.
     "Customers book on phones and computers. The owner uses a computer." -->

## Vision and principles
<!-- This release in one sentence: what v1 does for whom.
 Vision, 2 to 3 sentences: how the user's life is better in 3+ years if this works, told from their side.
     Principles, 3 to 5 tie-breakers for when two good things clash, e.g. "simple beats powerful",
     "never trade the user's privacy for growth". One should answer "should we build it?"
     Then ask of each finish-line item: how could we still fail even if this is met? -->

## Appetite
<!-- How much time v1 is worth, decided before estimating.
     Count real hours: e.g. "6 weeks, about 15 hours a week each = ~180 hours total".
     If the work won't fit, cut scope. Don't stretch the time. -->

## v1 finish line (5 to 8 items)
<!-- Each item is a check a person can try, written as "<who> can <do what>".
     When every box is ticked and someone has actually tried it, v1 is done. -->
- [ ] <e.g. "A new user can sign up with email and see an empty dashboard">
- [ ]
- [ ]
- [ ]
- [ ]

## Not doing in v1
<!-- At least 3. The tempting things. Each one moves to the tracker's "Later" label. -->
- <e.g. "App Store app (the website works on phones; that's enough for v1)">
-
-

## Rabbit holes
<!-- Parts that are unknown or tricky enough to eat the whole budget,
     and how we'll avoid them (simplify, fake it, decide early). -->
- <e.g. "Calendar sync: v1 sends an email instead; real sync is Later">

## How we'll know it worked
<!-- 1 or 2 things you could observe after launch. -->
- <e.g. "3 shops use it for real bookings for 2 weeks without falling back to texting">

## Who owns what
| Area | Owner | Notes |
|---|---|---|
| Product decisions and screens | <name> | |
| Data and backend | <name> | |
| Tracker and project state upkeep | <name> | |
| Tie-break rule | | Area owner decides; big calls (stack, scope, dates) need both |

## How we work
- Planning in Cowork, building in Claude Code. Hand-off is through tickets, not chats.
- Cycles: 2 weeks. Planning at the start of each (`plan-the-build`).
- New ideas mid-cycle go to "Later" unless something of equal size comes out.
- Before closing a ticket: `is-it-done` → `wrap-up` → update the project state.

## Milestones (rough)
<!-- 2 to 4 slices of the finish line, each usable on its own. Only the first gets
     detailed tickets now. Dates are targets; the project state holds the live one. -->
1. <name>: finish-line items <#, #>, target YYYY-MM-DD
2.
```
