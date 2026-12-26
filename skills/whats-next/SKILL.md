---
name: whats-next
description: 'Pick the one task to do now. Say "what should I work on next", "what''s next", "what should I do today". Use automatically at the start of a work session, or right after finishing a ticket.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: project-manager
---

# What's next

> **In plain English:** Read where the project stands and what is on the task list, then pick the one next thing to work on and say why. Also point out anything in the plan that doesn't add up. Think of a GPS when you start the car: where you are, the next turn, and a warning if two road signs disagree.
>
> **Use it when:** you sit down to work and aren't sure what to do first.
> **You get:** a one-screen briefing: one pick, a backup, the checks the pick needs, blockers, and things that don't add up.
> **Usually takes:** 5 to 15 minutes
> **Phase:** Build, Anytime

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define priorities, a current goal, work-in-progress limits or how tickets are chosen, follow those over the rules below.

**Project state:** Read the project state first, if the project has one. It holds the big picture (phase, milestone, last done, next up, open decisions); the tickets hold the individual tasks. Where it lives is set by `../ask-the-crew/references/project-state-source.md`: in tracker mode the tracker holds both, so read it once; in file mode read `docs/project-state.md` first, then the tracker, and if the two disagree, say so and ask which is right.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- The start of a work session or a new day.
- After finishing a ticket, before picking the next one.
- When the plan feels noisy and nobody is sure what matters.

**"Start ticket 4"?** They already picked. Don't brief them. Read that ticket (the tracker, or the project state), say in one line what you'll build and about how long, then start the skills on its "Build with" line, in order. No such line? Pick them with the table in `../plan-the-build/references/ticket-template.md`. If an earlier ticket it needs isn't done, say that first.

Skip it for writing a status report for others.

**Lost about the whole project, not just the next ticket?** If the user can't say what the project is for, which phase it's in, or the repo feels like a mess, stop here. Hand off to `ask-the-crew` to get oriented, or to `back-on-track` when things are broken or tangled.

## Workflow

Copy this checklist into the response and tick it off:

```
Briefing progress:
- [ ] 1 Read the project state, then find the current goal and its date in the tracker
- [ ] 2 Read in-progress, blocked, ready and overdue work; trace each to the goal
- [ ] 3 Scan for contradictions (including state file vs tracker, in file mode)
- [ ] 4 Pick the one next thing, with the reason
- [ ] 5 Match the checks to the size of the pick
- [ ] 6 Review pass: check, fix, re-check
- [ ] 7 Write the briefing
```

### 1. Find where things stand

1. **Project state.** Read it from wherever `../ask-the-crew/references/project-state-source.md` says it lives. Note the phase, current milestone, "Last done", "Next up" and open decisions.
2. **Tracker.** Read it if a tool is connected. For example, the Linear MCP has `list_cycles`, `list_milestones`, `list_projects`, `get_project` and `list_issues`. If no tool is connected, ask: what is the current goal, its date, and what's in progress?
3. **Nothing to go on?** If there is no tracker data and no project state, stop. Send the user to `ask-the-crew`, which sets up the project state and a first goal. Don't invent a plan.
4. **Compare the two (file mode only).** In tracker mode the tracker is the project state, so skip this step. Look for places they disagree. Examples: the state file names milestone 2 but the tracker's active milestone is 3; "Next up" points at a ticket that is closed or missing; the two show different dates. Report it plainly: "The state file says X, the tracker says Y. Which is right?" Don't fix either one yourself.

Name the goal in one line with its target date. Everything below is judged against it. If the goal itself looks out of date (a stakeholder has said otherwise, or the team is clearly working toward something else), say so first. Every other recommendation depends on it.

### 2. Read the work

Collect, for the current goal:
- **In progress:** assigned, started, not done.
- **Blocked:** waiting on a person, a decision, access or another ticket.
- **Ready:** has a clear title and acceptance criteria and no open blocker (see `is-it-done` for the full Ready gate).
- **Overdue:** past its due date.
- **Recently closed:** the last few items marked done, to check they really are.

**Trace every in-progress item up the chain:** ticket → the feature or epic it serves → the goal. An item that can't be traced is off-goal work, however useful it looks.

**Map what waits on what.** Note which items can't start until another finishes. The chain of must-finish-first items that decides the goal's date is the critical path. A small, boring ticket on that chain matters as much as the must-have it unblocks.

### 3. Scan for contradictions

Use `references/contradiction-checks.md` for the full list. The common ones:

| Check | Looks like |
|---|---|
| State file vs tracker | The state file's milestone, dates or "Next up" don't match the tracker (file mode only) |
| Dates disagree | Project target after its milestone's date; issue due after the goal it belongs to |
| Stale | In progress with no update for a week or more |
| Rolled over | Carried into a new cycle twice or more |
| Off-goal work | In progress but not traceable to the current goal |
| Orphan blocker | Blocked with no named person or date to unblock it |
| Too much at once | More items in progress than people to work on them |
| Done but open | Pull request merged but ticket still open, or ticket closed with no merged work |
| Done but not verified | Closed, but nobody checked it against its acceptance criteria or the user scenario |
| Decided but not done | A decision was recorded days ago, but no ticket or change carries it out |
| Too many goals | More than 2 or 3 goals being pushed at once. Focus on the few that matter; most changes don't move anything |
| Feature, not problem | The goal is "build X" with no problem or number behind it, so nobody can tell if X worked |
| Upkeep crowding out the goal | Bugs, support and upgrades ("keep-the-lights-on" work) take most of the cycle. Name how much, so the goal's date is honest |

Report each finding with the ticket link and a suggested fix. Don't change tickets or the project state. Propose.

### 4. Pick the one next thing

If the project state's "Next up" names a task, start there. Still walk the rules below: an earlier rule can outrank it.

Walk these rules in order and stop at the first that gives an answer:

1. **Unblock others.** A blocker you can clear that is holding up someone else's active work. If anyone is stuck on active work, the project is stalled. Nothing outranks that.
2. **Finish before starting.** In-progress work on the current goal that is closest to done.
3. **Critical path first.** Among the rest, the item that other must-haves are waiting on, even if it looks minor on its own.
4. **Must-have for the goal.** The top item above the "must have" line (without it, the goal fails).
5. **Scariest unknown first.** Among must-haves, the one with the most uncertainty. Surprises then come early instead of near the deadline.
6. **A bug that keeps coming back** goes ahead of new features. Each visit costs more than fixing it once.
7. **Ready beats not ready.** If the best candidate isn't Ready, the next thing is making it Ready (write acceptance criteria, clear the blocker).

**Mostly up and down lately?** If the app has already used up its allowed downtime for the month, steadying it is the next thing, before any feature.

**Long list, no order?** Give each item three guesses: how many people it reaches, how much it helps them, and how sure you are. Multiply, divide by the effort. Work on the top fifth and say out loud what you're dropping. The numbers are for comparing, not for deciding alone.

Give one recommendation, the rule that chose it, and one backup in case it's blocked. Check that the backup has no open questions either. That way the next piece of work is ready before the current one ends.

If someone questions the order, first ask what has changed since the order was set (a new goal, a stakeholder's request, a new problem, more or fewer people). If nothing has, keep the order and say why. If something has, flag it as a decision for a human.

### 5. Match the checks to the size of the pick

Say which size the pick is and list the checks it needs:

| Size of change | Run |
|---|---|
| Tiny (copy, styling, config typo) | tests that already exist + `wrap-up` |
| Normal feature | + `test-first`, `is-it-done`, plus `plan-screens`, `write-screen-text` and `check-accessibility` if it changes screens |
| Touches login, permissions, personal data, money, or which customer sees what | + `what-could-go-wrong`, `security-check`, `check-database` |

Running every skill on every change is itself a problem: it buries the important checks.

### 6. Review pass

Check, fix, then re-check until every line passes:

- [ ] The current goal and its date are named.
- [ ] Exactly one recommendation, with the rule that picked it.
- [ ] The recommendation traces to the current goal (or the briefing says why not).
- [ ] The backup is Ready.
- [ ] The pick's size and its checks are named.
- [ ] Every disagreement between the state file and the tracker is listed, with a question (file mode only).
- [ ] Every contradiction has a link and a suggested fix.
- [ ] Every human decision is framed as below.
- [ ] Nothing is stated as fact that wasn't read from the project state or tracker, or confirmed by the user.

### 7. Write the briefing

Keep it under one screen:

```markdown
**Goal:** <milestone or cycle>, due <date> (<n> days left)

**Do next:** <ticket link and title>
Say: "Start ticket <number>" in a new session
Build with: <the 1 to 3 skills that build it>
Why: <rule that picked it, one or two lines>
Checks this needs: <Tiny / Normal / Sensitive>: <skills from the table>
Backup: <ticket> if that one is blocked (Ready: yes)

**In progress:** <list, one line each, with the goal each serves>
**Blocked:** <item, blocked by, who unblocks, by when>
**Critical path:** <the chain that sets the date, one line>

**State file vs tracker (file mode only):** <"agree", or each difference with "Which is right?">

**Things that don't add up:**
- <contradiction, link, suggested fix>

**Needs a human decision:** <or "none">
- <the decision> · Who decides: <name> · Decide by: <date, or what closes the option>
  Options: <A>, <B>, do nothing (<what happens if we don't act>)
  Stakes: <how long the effect lasts; cost if wrong; easy or hard to undo>
```

**Framing a decision.** Size it before asking: how long its effect lasts, what it costs if wrong, and when the option disappears. Small, easy-to-undo choices where any reasonable option is fine don't need a meeting. Say which option you'd take and move on. Bigger ones get a short list of real options, always including "do nothing", and the name of whoever decides.

## Common mistakes

- **Recommending three things.** A list of options pushes the choice back to the reader. Pick one.
- **Blocked, so start something new.** Being blocked is a task: unblock it first.
- **Starting new work while old work sits half-done.** Unfinished work has cost and no value yet.
- **Picking the easy ticket.** Easy work feels productive but leaves the risky unknowns for the end.
- **Ignoring a small blocker on the critical path.** A minor ticket can hold up a must-have. Judge it by what waits on it.
- **Trusting the tracker (or the state file) blindly.** A ticket marked "in progress" for weeks is often really stuck or abandoned. One marked "done" may not do what the user needed. A state file nobody updated may describe last month.
- **Re-arguing priorities with nothing new.** If nothing has changed since the order was agreed, reopening it just burns time. Make the call, then don't keep poking a settled decision.
- **Editing tickets to "clean up".** Closing, moving or re-dating tickets changes the plan. That's a human call.
- **Running every check on every task.** Use the size table. Too many checks bury the ones that matter.

## Stays human

Claude reads and recommends; people decide:
- The priority order and what sits above the "must have" line.
- Cutting, deferring or closing stale work.
- Moving any date.
- Taking on work outside the current goal, and what gets cut to make room for it.
- Which is right when the state file and the tracker disagree.
- Any decision in "Needs a human decision".

## Next step

Picked a task → start the skills on its "Build with" line, with `test-first` for a normal or sensitive change. Finished it → `wrap-up`, then `is-it-done`. Lost on the whole project → `ask-the-crew` or `back-on-track`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
