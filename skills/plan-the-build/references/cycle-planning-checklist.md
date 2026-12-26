# Cycle planning checklist

Run at kickoff and at the start of every cycle (default 2 weeks). Tick each item or mark "n/a" with a reason. Items marked (human) need a person's yes.

## A. Look back (skip on the first cycle)
- [ ] Listed what finished last cycle: merged AND checked against acceptance criteria.
- [ ] Listed what didn't finish, with the reason: too big, blocked, discovered work, interruption, unclear.
- [ ] Each unfinished ticket re-decided: keep as is / split / shrink / move to Later / drop (human). Not auto-rolled.
- [ ] Any ticket that has rolled over twice is split, rethought or dropped.
- [ ] One thing to do differently this cycle, if a pattern showed up.

## B. Where we're going
- [ ] Current milestone, its finish line and due date read from the project state.
- [ ] File mode only: state file and tracker agree. If not: flagged and resolved (human).
- [ ] Milestone still the right one? If v1 learning changed priorities, propose a change (human).
- [ ] Parked ideas in "Later" skimmed: anything now more important than planned work? (Swap only; don't add.)

## C. Tickets
- [ ] Every finish-line item of the current milestone has at least one ticket (or is already done).
- [ ] Each ticket follows `ticket-template.md`: verb-first title, why, 2 to 5 acceptance criteria, one owner, size, risk size.
- [ ] Each ticket is 2 days or less. Bigger ones split. Unknowns become time-boxed spikes.
- [ ] At least one "what if it goes wrong" check on each ticket that has user input or data.
- [ ] Tickets touching new screens or tables flagged for `plan-screens` / `check-database` first.
- [ ] Sensitive tickets (login, permissions, personal data, money) flagged for the extra checks in "Match checks to risk".

## D. Order
- [ ] "Blocked by" links set.
- [ ] Critical path (longest chain of waiting tickets) named and scheduled first.
- [ ] Neither person's first ticket waits on the other's unfinished work.
- [ ] The first few days aim at one piece working end to end, not several half-done layers.

## E. Fit
- [ ] Real hours per person counted (days available x realistic hours, minus time off) (human).
- [ ] Planned work at about two-thirds to three-quarters of real hours.
- [ ] Must-haves fit inside that; nice-to-haves marked with `~`.
- [ ] One-line cycle goal written, with the end date.
- [ ] Midpoint check scheduled: if behind, cut `~` items first, then simplify must-haves. The end date doesn't move.

## F. Commit
- [ ] Plan shown as a list and agreed (human).
- [ ] Tickets created or updated in the tracker after the yes; nothing closed or deleted without asking.
- [ ] Project state updated (tracker or file, see the ask-the-crew skill's `references/project-state-source.md`): milestone, health, next up, parked ideas, date.

## Rules during the cycle
- New idea → "Later" label, unless something of equal size comes out (human decides the swap).
- Bug that blocks the milestone → swap it in, swap something out.
- Production down or data exposed → `its-broken` now; re-plan after.
- Stuck more than a day on one ticket → say so at once; don't wait for the next check-in.
