---
name: whats-next
description: 'Pick the one task to do now. Say "what should I work on next", "what''s next", "what should I do today". Use automatically at the start of a work session, or right after finishing a ticket. Start this skill first when a request matches.'
---

# What's next

Pick the one task to do now and flag what doesn't add up. Project rules win (goal, priorities, limits). First read `../ask-the-crew/references/plain-talk.md` and the project state.

**"Start ticket 4"?** No briefing. Read it, say in one line what you'll build and how long, then run its "Build with" skills in order (none: see `../plan-the-build/references/ticket-template.md`). Needs an unfinished ticket: say so first.

**Lost overall?** Stop: `ask-the-crew`, or `back-on-track` if it's broken or tangled. Not for status reports to others.

Copy the steps as a checklist and tick them off.

1. **Find the goal.** Read the state, then the tracker (tracker mode: one read covers both). No tool: ask for goal, date and work in progress. No data: stop, send them to `ask-the-crew`; never invent a plan. If the goal looks out of date, say so first.
2. **Read the work:** in progress, blocked, ready (clear title, acceptance criteria, no blocker), overdue, recently closed. Trace each in-progress ticket to its feature and goal. Map what waits on what and the critical path.
3. **Scan for contradictions** (below).
4. **Pick one.** Start from "Next up"; the first rule that fits wins:
   1. Clear a blocker on someone's active work.
   2. Finish the goal work closest to done; if blocked, unblock it.
   3. Critical path, however minor it looks.
   4. Top must-have (without it the goal fails).
   5. Scariest unknown among must-haves.
   6. Recurring bug, before new features.
   7. Best candidate not Ready: make it Ready.

   Month's allowed downtime used up: steady the app first. Long unordered list: score reach x help x sureness / effort; work the top fifth, say what you drop. Order questioned: ask what changed (goal, request, problem, people). Nothing: keep it, say why. Otherwise a human decides.
5. **Size the checks.** Too many bury the important ones.
   - Tiny (copy, styling, config typo): existing tests, `wrap-up`.
   - Normal: also `test-first`, `is-it-done`; for screens, `plan-screens`, `write-screen-text`, `check-accessibility`.
   - Sensitive (login, permissions, personal data, money, which customer sees what): also `what-could-go-wrong`, `security-check`, `check-database`.
6. **Review, fix, re-check:** one pick, tied to the goal or saying why not; backup Ready, no open questions; each fact read or confirmed by the user.
7. **Write the briefing,** every field, under one screen.

## Contradictions

Report what, where (link), why it matters, fix. Never change tickets or the state yourself: either can be wrong.

- **State file vs tracker** (file mode only) differ on milestone, dates or "Next up": "The state file says X, the tracker says Y. Which is right?"
- **Project and milestone dates differ:** pick one, update the other, log it.
- **Due after its goal:** move out or flag at risk. **Overdue:** new date or cut.
- **In progress, no update for a week:** owner unblocks, splits or returns it to backlog.
- **Rolled over twice:** split or cut.
- **Off-goal or no parent feature:** link it, ask which goal it serves, or pause.
- **Blocked, no person or date:** name both.
- **More in progress than people:** finish or pause some.
- **Merged but open:** close with a comment. **Closed, no merged work or comment:** reopen or add evidence.
- **Closed but never checked** against criteria, the user scenario, or by whoever reported it: ask for the check (`is-it-done`).
- **Started, no acceptance criteria:** write them first.
- **Duplicates:** merge and link.
- **Decided days ago, not done:** name a ticket and owner.
- **Must-have waits on a low-priority or unassigned ticket:** raise it or set owner and date.
- **Work added, none cut:** ask what comes out or flag the date.
- **More than 2 or 3 goals:** ask which matter; park the rest in "Later".
- **Goal is "build X":** restate as problem plus number.
- **Mostly upkeep this cycle:** say how much; cut scope or move the date.

## Briefing

```markdown
**Goal:** <milestone or cycle>, due <date> (<n> days left)

**Do next:** <ticket link and title>
Say: "Start ticket <number>" in a new session
Build with: <1 to 3 skills>
Why: <rule, 1 or 2 lines>
Checks this needs: <size>: <skills>
Backup: <ticket> if blocked (Ready: yes)

**In progress:** <one line each, goal served>
**Blocked:** <item, blocked by, who unblocks, by when>
**Critical path:** <one line>
**State file vs tracker (file mode only):** <"agree" or differences>

**Things that don't add up:**
- <contradiction, link, fix>

**Needs a human decision:** <or "none">
- <decision>. Who decides: <name>. Decide by: <date or what closes the option>
  Options: <A>, <B>, do nothing (<result>)
  Stakes: <how long; cost if wrong; easy or hard to undo>
```

Small and easy to undo: say your pick and move on.

**Theirs to decide:** priorities, must-haves, cutting, deferring or closing work, dates, off-goal work and what it replaces, state file or tracker.

**Next:** the "Build with" skills. Finished: `wrap-up`, then `is-it-done`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
