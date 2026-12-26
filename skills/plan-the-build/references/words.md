# Words you'll see: Plan the build

Plain meanings for the terms this skill uses. Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| Milestone | A slice of v1 that is useful on its own and can be demoed ("people can sign up and log in"). Has its own finish line and date. |
| Ticket (issue) | One piece of work, one owner, 1 to 2 days. Lives in the tracker. Template: `references/ticket-template.md`. |
| Acceptance criteria | 2 to 5 plain checks that say the ticket works, written so someone else could try them. "How we'll know it works." |
| Cycle (sprint) | A fixed block of time, default 2 weeks. The end date never moves; what's inside it can shrink. |
| Fixed time, flexible scope | Instead of "build all this, however long it takes", it's "build the most important things that fit in 2 weeks". |
| Must-have / nice-to-have | Must-haves make the milestone count. Nice-to-haves (prefix the title with `~`) get built only if time is left. |
| Dependency | Ticket B can't start until ticket A is done. "B is blocked by A." |
| Critical path | The longest chain of tickets that wait on each other. It sets the earliest the milestone can finish. A delay anywhere on it delays everything. |
| Vertical slice | A thin piece that works end to end (screen + server + database) rather than a whole layer at once. Like building one complete room before painting every wall in the house. |
