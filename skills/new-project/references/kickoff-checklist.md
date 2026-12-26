# Kickoff checklist

The detailed version of the `new-project` workflow. Tick each item or mark it "n/a" with a reason. Items marked (human) need a person's yes.

## A. Before anything: what exists?
- [ ] Looked for `docs/`, `CLAUDE.md`, README, planning notes, PR/FAQ or pitch, tracker project, existing code.
- [ ] Listed what was found and what will be reused.
- [ ] Nothing will be overwritten; edits to existing files are proposed first.

## B. The idea is solid enough to plan
- [ ] Problem stated with one real example of someone having it.
- [ ] A specific "who it's for".
- [ ] Today's workaround named.
- [ ] If any of the three is vague: paused and suggested `talk-to-users` or `test-my-idea`.
- [ ] Asked whether a tracker is the source of truth for project state, and which project (human). Rule: the ask-the-crew skill's `references/project-state-source.md`.

## C. `docs/v1.md` (template: `v1-one-pager-template.md`)
- [ ] Appetite set in weeks and real hours per person (human).
- [ ] Finish line has 5 to 8 items, each written as "<who> can <do what>".
- [ ] Not-doing list has at least 3 items (human).
- [ ] Rabbit holes listed with how to avoid each.
- [ ] "How we'll know it worked": 1 or 2 observable signals.
- [ ] Rough milestones: 2 to 4 slices, each usable on its own; the first is the riskiest or most central part.
- [ ] Marked "Agreed" with both names and the date (human).

## D. People and hand-off (two-person team)
- [ ] One owner per area (product/screens, data/backend, tracker upkeep) (human).
- [ ] Tie-break rule written down.
- [ ] Check-in rhythm agreed: planning at cycle start, one mid-cycle blocker check.
- [ ] Hand-off agreed: Cowork plans into tickets; the CLI builds from tickets; decisions in chat get written down before the chat ends.
- [ ] Where each person works noted (for example "Person A: evenings, CLI; person B: weekends, Cowork"), so expectations match reality.

## E. Tools stay open
- [ ] No framework, database or host picked here. `pick-my-stack` does that next.
- [ ] "What do we build this with?" listed as an open, blocking decision with an owner.
- [ ] Tools the user already named, or existing code already uses, written down as they are.

## F. Tracker (propose first, create after a yes)
- [ ] One project for v1, description links to `docs/v1.md`.
- [ ] One active milestone with a due date; others named but rough.
- [ ] A "Later" label (or status) for parked ideas; not-doing items filed there if worth keeping.
- [ ] Cycles on, 2 weeks long, start day agreed.
- [ ] No extra labels, views or automations yet.

## G. Files in the repo
- [ ] Tracker mode: no `docs/project-state.md`; phase line, milestone and finish line set in the tracker. File mode: `docs/project-state.md` created from the ask-the-crew skill's `references/project-state-template.md`, phase "Plan".
- [ ] DevCrew block from `claude-md-block.md` added to `CLAUDE.md` (created or appended, never replaced), with its `Project state:` line filled in.

## H. Repo basics (small now, painful later)
- [ ] README says what the project is and how to run it locally, in steps a newcomer can follow.
- [ ] Secrets stay out of git: `.env` (and similar) in `.gitignore`; an `.env.example` lists the names with no values.
- [ ] Main branch changes go through pull requests, even for a team of two.
- [ ] One check command runs the tests and linter (for example `npm run check`), noted in `CLAUDE.md`.
- [ ] A starting Definition of Done agreed (default in the `is-it-done` skill).

## I. Review pass (check, fix, re-check)
- [ ] `docs/v1.md`, the tracker and (file mode) the state file show the same milestone and date.
- [ ] Every open decision has one owner and a decide-by date.
- [ ] Nothing on the not-doing list also appears on the finish line.
- [ ] The finish line plausibly fits the appetite; if not, cuts proposed.

- [ ] No app code was written.

Next: `pick-my-stack`, then `plan-the-build` for the first milestone and first cycle.
