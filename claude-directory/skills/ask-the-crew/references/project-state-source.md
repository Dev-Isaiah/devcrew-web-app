# Where project state lives

Every skill reads and writes project state in exactly **one** place, because two copies drift apart.

## Which mode? Stop at the first match (once per session)

1. **`docs/project-notes.md` or `CLAUDE.md` names the source,** like `**Project state:** Linear, project "Acme v1"` or `**Project state:** docs/project-state.md`. That always wins, even if another tracker is connected.
2. **A tracker is connected and this project is clearly in it** (name in either of those, `docs/v1.md` or README, or the only sensible match): **tracker mode**. Offer once to save the `Project state:` line in `docs/project-notes.md`.
3. **Connected, but you can't tell which project:** ask once, "Is project state in <tracker>? Which project?" The answer picks the mode. Offer to record it.
4. **No tracker connected: file mode,** `docs/project-state.md`.

**The notes name a tracker that isn't connected now:** say so, and ask them to reconnect it or paste the milestone and in-progress list. **Don't** create the file instead, not even once.

**Both modes:** show the exact change (where, field, text) and write after a yes. Goal, milestone, due date and health always need a human yes.

## Tracker mode

- Read first: active milestone (name, date, latest health and why), In Progress and blocked tickets. Decisions if needed.
- **Never create `docs/project-state.md`.** If an old one exists, the tracker is right: say the file is out of date, offer to move anything only it holds into the tracker, then to delete it. All after a yes.
- No home for a piece of state? Keep it in one pinned ticket or tracker document titled "Project state", not in the repo.

## File mode

- Use `project-state-template.md`. `new-project` creates it for a new project; `ask-the-crew` offers it for an existing one.
- File and tracker disagree: say so and ask which is right.

## Where each update goes

Linear shown; use the nearest equivalent elsewhere. In file mode, use the section of the same name.

| State | Tracker mode (Linear) |
|---|---|
| Phase | First line `Phase: Build` in the project description |
| Goal | Project summary, linking `docs/v1.md` |
| Current milestone, due | Active project milestone: name, target date |
| Finish line | Checklist in the milestone description |
| Health and why | Project update: On track, At risk or Off track, plus a one-line why |
| In progress, blocked | Read statuses and "blocked by" links. File mode: not stored; read the tracker or ask |
| Last done | Read completed tickets |
| Next up | Order and owners of next tickets in the current cycle |
| Open decisions | A ticket each, label "Decision", with owner (assignee) and decide-by date (due date). Waiting tickets are "blocked by" it |
| Decided | A Linear document each, listed in the project's "Decision log" (`save-a-decision`). Close the decision ticket with a link. File mode links `docs/decisions/` |
| Parked ideas | Label "Later", kept out of every cycle |
| Last checkup, next due | Close the checkup ticket (label "maintenance") with the report linked; open the next, due in about a month |
| Last updated | Automatic. File mode: by hand |
