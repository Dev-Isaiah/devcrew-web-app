# The DevCrew block for a project's CLAUDE.md

Claude Code reads the project's `CLAUDE.md` at the start of every session, like a briefing sheet taped to the door. Paste the block below into it.

- No `CLAUDE.md` yet: create one at the project root with this block.
- `CLAUDE.md` exists: add the block near the top. Don't replace the project's own rules; if they conflict with this block, the project's rules win.
- Replace the `Project state:` placeholder with one of its two forms: the tracker and project (for example `Linear, project "Acme v1"`), or `docs/project-state.md` when there's no tracker. One line, so every session knows where to look without guessing. The rule behind it: the ask-the-crew skill's `references/project-state-source.md`.
- `Auto-save:` starts as `on`. Tell them once in one line, and set it to `off` if they'd rather be asked each time.
- Set `Teach:` to `on` if the person wants to learn as they go. Default `off`. Ask them once.
- Keep it short. Claude follows short, specific instructions more reliably than long ones.

---

```markdown
## How we work (DevCrew)

**Project state:** <Linear, project "Project name"> or <docs/project-state.md (no tracker)>

**Teach:** off <!-- off = short and plain, teach only when asked. on = add a short "why this matters" note to each result. -->

**Auto-save:** on <!-- on = Claude saves finished steps by itself and tells you. off = it asks first. Merging into main and going live always need your yes. -->

**How to talk:** short, plain words, answer first. Say "finished" or "not finished", which page,
what happened, how you checked it, and the exact words to say next. Rules: the DevCrew
`ask-the-crew` skill's `references/plain-talk.md`. When to stop checking: `know-when-to-stop.md` there.

**How to write:** everything should read like a person wrote it, including replies, plans and reports.
Before writing anything beyond a chat reply, read `sound-human.md` in that same folder, and
`web-page-copy.md` for web pages.
Use real details from this project. Never invent customers, quotes or numbers.

**Every session, first:** read the project state from the place named above (where the
project stands) and `docs/v1.md` (what v1 is and what we're not doing). If either is
missing, say so. Keep one copy of project state only: never start a second one elsewhere.

**Every new request:** check the DevCrew skills first and start the one that fits, even in the
middle of a chat and even if the plan already seems to answer it. "What should I build this
with?" starts `pick-my-stack`. "People need accounts" starts `add-login`. Too small for a skill
(a typo, a color)? Just do it. Finish one step, name the next one, and don't start building
before the user asks.

**Not sure what to do, or the user seems lost?** Run the `ask-the-crew` skill. If the project
looks like a mess (dates passed, tickets contradict each other, nothing finishing),
run `back-on-track`. Don't start new work while lost.

**One ticket, one session.** "Start ticket 4" means: read ticket 4, say in one line what you'll
build and about how long, then start the skills on its "Build with" line. When it's finished,
checked and saved, say so and suggest a new session for the next ticket.

**Mid-build, start the skill for the piece you're on:** a page where people type or choose →
`build-a-form`. A page that shows saved data → `load-data-on-screens`. Sign up or sign in → `add-login`.

**Work comes from tickets.** Build what the ticket says. If it's unclear, ask or comment
on the ticket. New ideas go to the tracker's "Later" label, not into the current work.
Anything decided in chat gets written into a ticket, a decision record, or the project state.

**Match checks to risk:**
| Size of change | Run |
|---|---|
| Tiny (copy, styling, config typo) | existing tests + `wrap-up` |
| Normal feature | + `test-first`, `is-it-done`, plus `plan-screens`, `write-screen-text` and `check-accessibility` if it changes screens |
| Touches login, permissions, personal data, money, or which customer sees what | + `what-could-go-wrong`, `security-check`, `check-database` |

**Before closing a ticket, in this order:**
1. `is-it-done`: does it pass its acceptance criteria and our Definition of Done?
2. `wrap-up`: pull request description and the ticket's closing comment.
3. Update the project state (where: the line at the top): "Last done", "Next up", milestone health if it changed.
4. Update the owner's two pages, if the project has them: `docs/plan.html` (mark the ticket done) and `docs/how-my-app-works.md`.

**Ask a human before:** changing the goal, milestone, due date or scope; closing or deleting
tickets you didn't just finish; anything touching production data, secrets or money.
```
