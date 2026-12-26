# Words you'll see: Ask the crew

Plain meanings for the terms this skill uses. Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| Project state | Where the project stands: phase, milestone, health, what's next, decisions. Think of it as the bookmark in a book. It lives in the tracker if one is connected; otherwise in one page in the repo, the state file (format: `references/project-state-template.md`). The rule: `references/project-state-source.md`. |
| Tracker | The tool holding the individual tasks (tickets), for example Linear. In tracker mode it also holds the big picture; in file mode the state file is the big picture and the tracker is the to-do list. |
| Phase | Which stage the work is in: Idea, Plan, Design, Build, Ship, Run, Maintain. Signals for each: `references/phase-signals.md`. |
| Milestone | A chunk of the product that is useful on its own, with a finish line and a due date ("people can sign up and log in", due Nov 20). |
| Finish line | The short list of checks that say a milestone (or v1) is done. Written before the work, not after. |
| Health | One of **On track**, **At risk**, **Off track**: an honest guess whether the milestone will hit its date. |
| MCP | Model Context Protocol: a plug that lets Claude read and write another tool, such as the Linear MCP for tickets. |
