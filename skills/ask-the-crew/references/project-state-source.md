# Where project state lives

This is THE rule for where every DevCrew skill reads and writes project state. Skills point here instead of naming a file, so the rule only has to be right in one place.

> **In plain English:** "Project state" is the big-picture answer to "where are we?": which phase, which milestone, how it's going, what's next, what's decided. It should live in exactly **one** place. If your team already tracks work in a tracker (like Linear), that tracker *is* the project state, and DevCrew reads and writes there. If you don't use a tracker, DevCrew keeps a one-page file in the repo instead.
>
> Think of it like a family calendar. It doesn't matter whether it's the paper one on the fridge or the shared one on everyone's phone. What matters is that there is only one. Two calendars means somebody eventually shows up on the wrong day.

## Words you'll see

| Term | Plain meaning |
|---|---|
| Project state | The big picture: phase, current milestone (name, date, health), finish line, what's in progress or blocked, last done, next up, open and settled decisions, parked ideas. Not the individual tasks. |
| Tracker | The app that holds the tickets, for example Linear, GitHub Issues or Jira. |
| Connected | Claude can read the tracker in this session, usually through an MCP (a plug that lets Claude read and write another app, such as the Linear MCP). |
| Source of truth | The one place that wins when two places disagree. |
| Tracker mode | Project state lives in the tracker. |
| File mode | Project state lives in `docs/project-state.md`, using `project-state-template.md` in this folder. This is the fallback. |

## Which mode? Check in this order, stop at the first match

1. **The project's `CLAUDE.md` names the source.** The DevCrew block has one line for it, like `**Project state:** Linear, project "Acme v1"` or `**Project state:** docs/project-state.md`. That always wins, even if a different tracker happens to be connected.
2. **A tracker is connected and this project is in it.** You can find the project (by the name in `CLAUDE.md`, `docs/v1.md` or the README, or because there's only one sensible match). Use **tracker mode**. Offer once to add the `Project state:` line to `CLAUDE.md` so the next session doesn't have to guess.
3. **A tracker is connected but you can't tell which project is this one.** Ask the user once: "Is project state in <tracker>? Which project?" Their answer picks the mode. Offer to record it in `CLAUDE.md`.
4. **No tracker connected.** Use **file mode**: `docs/project-state.md`, exactly as before.

**`CLAUDE.md` names a tracker, but the tracker isn't connected this session** (the MCP failed or isn't installed here): say so, and ask the user to reconnect it or paste the current milestone and in-progress list. **Do not** fall back to creating `docs/project-state.md`. Why: a file made "just this once" becomes a second copy that quietly drifts from the tracker, which is the exact problem this rule exists to stop.

## Tracker mode: the rules

- **Read the tracker first.** At minimum: the active milestone (name, target date, latest health and its reason), the In Progress tickets, and the blocked tickets. Then the open decisions and recent settled decisions if the skill needs them.
- **Never create `docs/project-state.md`.** If one already exists from before, treat the tracker as right. Tell the user the file is out of date, offer to move anything that exists only in the file (a parked idea, a decision) into the tracker, then offer to delete the file. All after a yes.
- **The tracker is shared, so ask before writing to it.** Show the exact change (which milestone, which field, what text), then write after a yes. Same rule as the file: any change to the goal, milestone, due date or health needs a human yes.
- **No home for something?** If the tracker has nowhere for a piece of state (GitHub Issues has no health field, for example), keep that piece in one pinned ticket or tracker document titled "Project state". It stays in the tracker, not in the repo.

## Where each update goes

Skills say *what* to update ("set health", "add to Decided"). This table says *where*. Linear is the worked example because the Linear MCP is the most common setup. For another tracker, use its nearest equivalent.

| Piece of state | Tracker mode (Linear) | File mode (`docs/project-state.md`) |
|---|---|---|
| Phase | A first line `Phase: Build` in the project's description | "Phase" section |
| Goal | The project's summary, linking `docs/v1.md` | "Goal" section |
| Current milestone, due date | The active project milestone: its name and target date | "Current milestone": Name, Due |
| Finish line for the milestone | A checklist in the milestone's description | "Finish line for this milestone" |
| Health and why | A project update with health On track, At risk or Off track, and the one-line why as its text | "Current milestone": Health, Why |
| In progress, blocked | Read the tickets' statuses and "blocked by" links. Nothing to write. | Not stored; read the tracker or ask |
| Last done | Read recently completed tickets. Nothing to write. | "Last done" list |
| Next up | The order and owners of the next tickets in the current cycle | "Next up" list |
| Open decisions | A ticket per decision, labeled "Decision", with an owner (assignee) and a decide-by date (due date). If work waits on it, mark the waiting ticket "blocked by" it. | "Open decisions" table |
| Decided | Each decision record is a Linear document on the project, listed in the project's "Decision log" document (`save-a-decision`). Close the decision ticket with a link to it. | "Decided" table, linking `docs/decisions/` |
| Parked ideas | Tickets with the "Later" label, kept out of every cycle | "Parked ideas (Later)" |
| Last checkup, next due | Close the checkup ticket (label "maintenance") with the report linked; open the next one with a due date about a month out | "Maintenance": Last checkup, Next due |
| Last updated | Automatic: the tracker records who changed what and when | "Last updated" line, by hand |

## File mode: the rules

- Format: `project-state-template.md` in this folder. One page, big picture only.
- No file yet: `new-project` creates it for a new project; `ask-the-crew` offers to create it for an existing one.
- If the file and the tracker you're reading by hand disagree, say so and ask which is right. Don't silently pick one.

## How a skill uses this

Every skill's **Project state** line points here. In practice:

1. Work out the mode with the four checks above (once per session is enough).
2. Read the state from that place.
3. When the skill says to update something, look up the row in "Where each update goes", show the change, and write it after a yes.
