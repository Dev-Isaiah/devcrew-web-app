# Project state template

This is the shared format for `docs/project-state.md`, the fallback for projects with no tracker as their source of truth. When a tracker is the source, this file is never created; see `project-state-source.md` in this folder. In file mode, every DevCrew skill that changes where the project stands reads and updates this file. Copy everything below the line into the project. The `<!-- comments -->` explain each section; keep them in the file so the next person (or Claude) knows what goes where.

Rules for the file:
- One page. If a section grows past about 10 lines, the detail belongs in the tracker or a doc, with a link here.
- Big picture only. Individual tasks live in the tracker (for example Linear).
- If this file and the tracker disagree, say so and ask which is right. Don't silently pick one.
- Dates as YYYY-MM-DD so they sort and nobody argues about 11/12 vs 12/11.
- Any change to the goal, milestone, due date or health needs a human yes.

---

```markdown
# Project state

<!-- The project's bookmark: where we are, what's next, what's undecided.
     Read at the start of every session (the DevCrew block in CLAUDE.md says so).
     Updated by: new-project, plan-the-build, back-on-track,
     is-it-done and wrap-up (after a ticket closes),
     ship-it, its-broken, checkup,
     save-a-decision, and by hand. -->

Last updated: YYYY-MM-DD by <name> <!-- or "Claude, confirmed by <name>" -->

## Phase
<!-- One of: Idea, Plan, Design, Build, Ship, Run, Maintain.
     If the product is live while a new feature is being built, write both,
     e.g. "Run (product) / Build (current milestone)".
     How to tell: the DevCrew ask-the-crew skill's phase signals. -->
Plan

## Goal
<!-- One line: what we're building and for whom. The long version is docs/v1.md. -->
<one line> (details: docs/v1.md)

## Current milestone
<!-- Only ONE active milestone at a time. Health is an honest guess, not a promise:
     On track = will hit the date with the planned scope.
     At risk  = might miss unless something changes (cut scope, unblock something).
     Off track = will miss; a human needs to choose: cut scope, move the date, or reset. -->
- Name: <e.g. "People can sign up and log in">
- Due: YYYY-MM-DD
- Health: On track | At risk | Off track
- Why: <one line, e.g. "payment provider decision is 4 days late">
- Tracker: <link to the milestone or project>

### Finish line for this milestone
<!-- 3 to 8 plain checks, written BEFORE the work starts. When every box is ticked
     (and someone has actually tried it), the milestone is done. Nothing else counts. -->
- [ ] <e.g. "A new person can sign up with email and land on their dashboard">
- [ ]
- [ ]

## Last done
<!-- The last 3 to 5 things finished, newest first. Date + ticket link.
     "Finished" means merged AND checked, not just "ticket closed". -->
- YYYY-MM-DD: <what> (<ticket>)

## Next up
<!-- The next 1 to 3 things, in order, each with an owner. Should match the tracker. -->
1. <what> (<owner>, <ticket>)

## Open decisions
<!-- Questions that must be answered by a person. Every row needs an owner and a date.
     A decision with no owner never gets made. Mark "Blocking" if work is waiting on it. -->
| Decision needed | Owner | Decide by | Blocking? |
|---|---|---|---|
| <e.g. "Which payment provider?"> | <name> | YYYY-MM-DD | Yes / No |

## Decided
<!-- Short log of decisions already made, newest first. The full reasoning lives
     in a decision record (docs/decisions/NNNN-title.md), made with save-a-decision.
     When a decision is replaced, keep the old row and add the new one. -->
| Date | Decision | Record |
|---|---|---|
| YYYY-MM-DD | <e.g. "Next.js + Supabase for v1"> | docs/decisions/0001-tech-stack.md |

## Parked ideas (Later)
<!-- Good ideas that are NOT for the current milestone. Parking is not a "no",
     it's a "not now". Mirrors the tracker's "Later" bucket. Date + who raised it.
     Review at the start of each cycle; delete ones nobody misses. -->
- YYYY-MM-DD: <idea> (<who>)

## Maintenance
<!-- Only matters once something is live. checkup updates this. -->
- Last checkup: YYYY-MM-DD <!-- or "not live yet" -->
- Next due: YYYY-MM-DD
```
