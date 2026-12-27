---
name: back-on-track
description: 'Rescue a messy or stalled project. Say "this is a mess", "we''re stuck", "everything''s behind". Use automatically when ask-the-crew finds the project lost, or when dates have passed with no new plan. Start this skill first when a request matches.'
---

# Back on track

Also use when nothing working merged in 2+ weeks, or tracker, state and code disagree. Production broken: run `its-broken` first. Project rules win, including on dates, scope and closing tickets. First read `../ask-the-crew/references/plain-talk.md` and the project state; verify that state.

Copy the steps as a checklist and tick them off.

0. **Size it.** What share of the goal is at risk? Emergency now, big today, minor (this week or next) or not real? Get facts, no blame. Name the problem and its first move:
- Failed decision: change the requirement, cut the lowest item or use an explored alternative.
- Under 3 in 4 chance of the date: cut, move it, or defer the risky piece or take it off the critical path.
- Low quality: slow down to an agreed bar; pay in features or time.
- Direction change: find the problem behind it; keep what fits, re-plan the rest.
- Disagreement: settle one question at a time from the last shared goal (step 5).
- Lost faith: if doubters are wrong, win a much smaller goal.
- Exhausted: lighten the load or move the date.
- Forced bad call: write objections and an alternative; limit it to one feature or milestone.
1. **Stop new work.** Say no new tickets start until step 7. Finish work with under an hour left; commit the rest to a branch as is.
2. **Run it; don't trust tickets.** Mark each item works, partly (what's missing), broken, not built or unverified (why, who checks, exact steps). Never "works" from code alone.
- Fresh clone, README followed exactly: gaps, `.env.example`, env names (never print secret values), check pass/fail counts.
- Branches and PRs (age, purpose, blocker), uncommitted work (ask).
- Deployed version (read-only, don't touch real user data): loads, matches main, last week's errors.
- Each finish-line item and "done" feature as a new user, with empty and filled accounts plus one failure case.
- Last good commit or deploy: restoring it and re-applying good changes may be faster (offer in C).
- False or conflicting parts of `docs/v1.md`, state, `docs/decisions/`, `CLAUDE.md`.
- Each person's work, blockers, real hours for the next 2 weeks and "done" for v1 (differences matter most).
3. **Compare with the finish line** in `docs/v1.md`. Table: item, real status, tickets, notes. List work outside it. If missing or vague, say so; write one in C (`new-project` step 3).
4. **List tickets with a suggested action. Change nothing yet.**
- Stale (2+ weeks): close, Later, or revive with an owner. Duplicate: merge, close one with a link.
- Contradictory: step 5. Off-goal: Later. No owner: assign or close. Done but broken: reopen or new bug.
- Rolled over 2+ times: split, rethink or drop. Over 2 days: split (`plan-the-build`).
- In progress without a branch, or the reverse: flag. Unsure: suggest dropping.

Then follow one idea to live and fix only the first place work waits, in order: test copy, manual deploy, slow or missing tests, tangled code.

5. **List blocking decisions:** question, what it blocks, options, suggested owner, decide-by date.
6. **Always offer exactly these,** each the simplest workable plan with real items, dates, hours and costs. Start with one painful spot, show the win, then widen:

|Option|Means|Cost|Good when|
|---|---|---|---|
|A. Cut scope|Keep date; name items for Later|Thinner v1|Date matters, core still works|
|B. Move the date|Keep finish line; date from work left and real hours|Later feedback, momentum sags|Nothing left to cut|
|C. Reset the plan|Keep code; rewrite `docs/v1.md` (finish line, not-doing list, appetite), milestones and cycle|1 to 2 days planning, tickets closed|Finish line unclear, plan outdated, or A and B feel wrong|
|Do nothing|Carry on|Name the likely result|Almost never; say why if picked|

In C, rebuild only what people still use. More help is no free fix: late helpers need ramp-up and coordination and rarely save the date. If the date already slipped, ask if A or C is more honest. If evidence is clear, recommend one and say why; don't choose.

7. **Humans choose** the option, cuts, dates, finish line and what outsiders are told, and all agree. If split, first discuss needs and where each can bend. Record it with `save-a-decision`, or the argument returns. Each step 5 decision gets an answer, or an owner and date.
8. **Rewrite and clean up.**
- State, where `../ask-the-crew/references/project-state-source.md` says (`ask-the-crew` template if a file): phase, goal, milestone, date, health, finish-line status, verified work, next, open decisions, decided, parked.
- Scope changed: update `docs/v1.md`; cuts go to not-doing or Later.
- Show all tracker changes; act only after a yes. Prefer Later or a closing comment to deleting, to keep history.
- List who must approve first and who to tell before it starts.
- Set daily or weekly check-ins (new problem: step 0) and time for problems you can only manage.
- Once stable, together pick 1 or 2 prevention fixes with owners.

**Report:** reality check (works, partly, broken, not built, unverified), biggest surprise, setup gaps, finish-line table, tickets, blocking decisions, options with recommendation; after the choice, new state and tracker changes.

**Next:** `plan-the-build`, then `ask-the-crew` each session.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
