# Contradiction checks

A list of the ways a project plan can quietly stop adding up, how to spot each one, and what to suggest.

Terms used below: a **cycle** is a fixed work period (often one or two weeks, also called a sprint). **Rollover** is when the tracker moves unfinished tickets into the next cycle by itself. An **epic** is a big feature made of several tickets. **Acceptance criteria** are checkable statements that say when a ticket is finished. The **critical path** is the chain of tasks that must finish one after another and so sets the finish date. The **state file** is `docs/project-state.md` (big picture), used only when no tracker is the source of project state (see the ask-the-crew skill's `references/project-state-source.md`); the **tracker** holds the individual tickets.

Run each check against the current goal. Report a finding as: what, where (link), why it matters, suggested fix. Never fix it silently.

| # | Check | How to spot it | Why it matters | Suggested fix |
|---|---|---|---|---|
| 1 | Project date vs milestone date | Project target date is later than the milestone it delivers, or the two disagree | People plan against different dates | Pick one source of truth; update the other; log it as a moved date |
| 2 | Issue due after its goal | An issue's due date falls after the milestone or cycle end | The goal can't finish on time as planned | Move the issue out of the goal, or flag the goal as at risk |
| 3 | Overdue | Due date in the past, still open | Either late or the date was never real | Ask: new date, or cut |
| 4 | Stale in progress | In progress, no comment, commit or status change for a week or more | Probably stuck or abandoned | Ask the owner: unblock, split, or move back to backlog |
| 5 | Rolled over twice | Carried into a new cycle two or more times | Stuck work hidden by auto-rollover | Split into a smaller piece, or cut |
| 6 | Off-goal work | In progress but not linked to the current milestone, cycle or project | Effort going to something the goal doesn't need | Link it (if it is needed) or pause it |
| 7 | Orphan blocker | Blocked with no named person or date to unblock | Nobody is going to unblock it | Name an owner and a date |
| 8 | Too much in progress | More in-progress items than people | Context switching; nothing finishes | Finish or pause until in-progress matches team size |
| 9 | Done but open | Pull request merged, ticket still open | Status looks worse than reality | Close with a closing comment (see `is-it-done`) |
| 10 | Closed but not done | Ticket closed, no merged work or closing comment | Status looks better than reality | Reopen or add evidence |
| 11 | Duplicate | Two tickets describe the same work | Double effort or conflicting fixes | Merge into one, link the other |
| 12 | Not ready but started | In progress without acceptance criteria | "Done" can't be judged | Write acceptance criteria before more work |
| 13 | Can't trace to the goal | Ticket has no parent feature or epic, or its feature isn't part of the current goal | Random features slip in without anyone choosing them | Link it to the goal it serves, or ask which goal justifies it |
| 14 | Done but not verified | Closed, but no check against acceptance criteria, the user scenario, or by the person who reported it | Work that meets the ticket's letter can still miss what the user needed | Ask for the check (see `is-it-done`) |
| 15 | Decided but not done | A decision record or comment from several days ago with no ticket, change or owner carrying it out | Decisions fail most often in the first days of execution | Create or name the follow-up ticket and owner |
| 16 | Hidden critical path | A low-priority or unassigned ticket that a must-have is waiting on | The goal's date depends on work nobody is watching | Raise its priority or give it an owner and date |
| 17 | Added without a trade | Work joined the goal this cycle, but nothing was cut or moved out | Scope grows until the date slips on its own | Ask what comes out, or flag the date as at risk |
| 18 | State file vs tracker (file mode only) | The state file names a different milestone, date or "Next up" than the tracker shows | People plan from whichever one they happen to read | Show both and ask which is right; update the other once a human answers |
| 19 | Too many goals | More than 2 or 3 goals or milestones being pushed at the same time | Effort spreads thin; most changes move nothing, a few would | Ask which 2 or 3 matter most; park the rest in "Later" |
| 20 | Feature, not problem | A goal phrased as "build X" with no problem or number behind it | X can ship and still fix nothing, and nobody can tell | Rewrite it as the problem plus the number that shows it's solved |
| 21 | Upkeep crowding out the goal | Bugs, support and upgrades take most of the cycle | The goal's date is fiction | Say how much time upkeep really takes; cut scope or move the date (human call) |

The "week or more", "twice" and "several days" thresholds are defaults. Use the project's own if it has them.

*See also: Linear Docs "Cycles" (automatic rollover) and Linear Method "Scope projects down"; Microsoft ISE Engineering Fundamentals Playbook, "Definition of Ready".*
