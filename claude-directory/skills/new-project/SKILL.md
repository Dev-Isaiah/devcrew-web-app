---
name: new-project
description: 'Set up a new project with a finish line. Say "start a new project", "kick this off", "we have no plan". Use automatically when starting a new app, or when a project has code but no plan. Start this skill first when a request matches.'
---

# New project

Plan only: what v1 is, when it's done, who owns what. Never write app code, pick or suggest tools, or offer to build, even after "looks good". Project rules win: extend existing plans, trackers and `CLAUDE.md`, never overwrite, and propose edits to existing files first. First read `../ask-the-crew/references/plain-talk.md` and the project state.

Has a v1 page and project state? `ask-the-crew`, or `back-on-track` if it's a mess. Unsure it's worth building? `test-my-idea`.

Copy the steps as a checklist and tick them off.

1. Reuse what exists: docs, notes, tracker, code, any `explain-my-idea` pitch.
2. Ask both people, a few at a time. Every pick-list includes "None of these". Websites only: if they want a phone or desktop app, ask if a website works. If not, this plugin doesn't cover it.
   1. What problem? One real example.
   2. Who exactly? Not "everyone".
   3. What do they do today instead?
   4. Appetite: how many weeks is v1 worth, in real hours per person?
   5. How will we know it worked? Observable, not "launched": one main number, one guardrail that must not get worse, covering users and any business.
   6. How will people first find it?
   7. Does a tracker hold the project state? Which project?
   8. How long will it live? Will whole companies share it (painful to add later)?

   Map today's steps with pains and good parts. Can't, or 1 to 3 vague? Stop; suggest `talk-to-users` or `test-my-idea`.
3. Write `docs/v1.md` from `references/v1-one-pager-template.md`, one page; extra goes to tickets or decision records. "Agreed" needs their yes.
   - Finish line: 5 to 8 checks a person can try, not feature names or "fast".
   - v1 is the smallest release its users would choose to use. Over the appetite? Cut items, don't add time.
   - Not-doing: at least 3, usually admin dashboard, phone app, dark mode, social login, payments, unless they're the point.
   - Hard date only if truly needed: prototype the risky part first, say the moment it slips.
   - Never change the vision because it got hard. If the release doesn't fit one sentence, scope isn't settled.
   - Ask of each item: "How could we still fail if this is met exactly as written?" Have their most skeptical contact read it.
4. With two people, agree owners in `docs/v1.md`: *mine, shared, yours*. One owner per area and ticket. The owner breaks ties and records the other's concern; stack, scope and dates need both. Stuck? Cheap test, then commit; reopen only on new facts. Renegotiate promises before their date. Sync at cycle start and mid-week.
5. Add a blocking decision with an owner: "What do we build this with?" Record any tools they named or the code uses.
6. Tracker: propose, create only after a yes. One project linked to `docs/v1.md`; one active milestone (riskiest or most central slice) with a due date, others rough; a "Later" label kept out of cycles; 2-week cycles, start day agreed. No other labels, views or automations. Ticket only the first milestone, in `plan-the-build`.
7. Project state, per question 7.
   - Tracker: no `docs/project-state.md`. Put `Phase: Plan` in the project description, the finish line as a milestone checklist, the tools decision, and parked ideas as "Later" tickets.
   - File: `docs/project-state.md` from `../ask-the-crew/references/project-state-template.md`, with phase Plan, the tools decision and parked ideas.
8. Offer the project notes in `references/claude-md-block.md`; add them after a yes.
9. Repo basics: README with run steps; `.env` in `.gitignore`, `.env.example` with names only; pull requests into main; one check command (tests and linter) and Definition of Done (default in `is-it-done`) in `CLAUDE.md`, after a yes. GitHub: `set-up-github`. First tickets once tools are picked: `.gitignore` before the first save, run and test commands, one real test, automatic deploy, separate practice and live copies, database changes as files, backup, logs, downtime alert.
10. Copy `../plan-the-build/references/plan-page-template.md` to `docs/plan.html`. Fill `PLAN` (rules: `plan-page.md` there): name, one line, 3 to 6 screens (`plan-screens` settles them), milestones, no tickets.
11. Re-check and fix: limits above hold; nothing is both finish line and not-doing; every area and open decision has one owner, decisions a decide-by date; files and tracker agree on milestones and dates; `docs/plan.html` opens.

Theirs to decide: problem, customer, appetite, finish line, not-doing, owners, ties, spending.

Report in under 12 lines: what v1 lets people do, how long, first milestone and date, owners. Then stop with:

```
The plan is ready. Open docs/plan.html to see it as a picture. Next, we pick what to build it with.
Say: "What should I build this with?"
```

Next is the first that's true (match the closing lines):
1. Tools not picked: `pick-my-stack`.
2. More than one kind of user: `plan-permissions`. "Who can see what?"
3. Otherwise `plan-the-build`. "Break this down into tickets."

Login, payments or personal data: `what-could-go-wrong` and `legal-check` before building.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
