# Project state template

For `docs/project-state.md`, file mode only (see `project-state-source.md`). Copy the block, comments included. One page, big picture only: a section past about 10 lines moves to the tracker or a doc, with a link. Dates as YYYY-MM-DD.

```markdown
# Project state

<!-- Read at the start of every session. Updated by DevCrew skills and by hand.
     Changes to goal, milestone, due date or health need a human yes.
     Tasks live in the tracker. -->

Last updated: YYYY-MM-DD by <name> <!-- or "Claude, confirmed by <name>" -->

## Phase
<!-- Idea, Plan, Design, Build, Ship, Run or Maintain. Live with a new feature
     under way: "Run (product) / Build (current milestone)". -->
Plan

## Goal
<what we're building and for whom, one line> (details: docs/v1.md)

## Current milestone
<!-- Only ONE active. Health is an honest guess.
     On track = will hit the date with the planned scope.
     At risk = might miss unless something changes.
     Off track = will miss; a human picks: cut scope, move the date, or reset. -->
- Name: <e.g. "People can sign up and log in">
- Due: YYYY-MM-DD
- Health: On track | At risk | Off track
- Why: <one line>
- Tracker: <link>

### Finish line for this milestone
<!-- 3 to 8 plain checks, written BEFORE work starts. Done = every box ticked
     and someone has actually tried it. -->
- [ ] <e.g. "A new person can sign up with email and land on their dashboard">

## Last done
<!-- Last 3 to 5, newest first. Finished means merged AND checked. -->
- YYYY-MM-DD: <what> (<ticket>)

## Next up
<!-- Next 1 to 3, in order. Should match the tracker. -->
1. <what> (<owner>, <ticket>)

## Open decisions
<!-- Every row needs an owner and a date. Blocking = work is waiting on it. -->
| Decision needed | Owner | Decide by | Blocking? |
|---|---|---|---|
| <question> | <name> | YYYY-MM-DD | Yes / No |

## Decided
<!-- Newest first. Full reasoning goes in the record (save-a-decision).
     If replaced, keep the old row and add the new one. -->
| Date | Decision | Record |
|---|---|---|
| YYYY-MM-DD | <decision> | docs/decisions/0001-title.md |

## Parked ideas (Later)
<!-- "Not now", not "no". Review each cycle; delete ones nobody misses. -->
- YYYY-MM-DD: <idea> (<who>)

## Maintenance
<!-- Once live. checkup updates this. -->
- Last checkup: YYYY-MM-DD <!-- or "not live yet" -->
- Next due: YYYY-MM-DD
```
