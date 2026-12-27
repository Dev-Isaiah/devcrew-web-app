# DevCrew block

Add near the top of `CLAUDE.md` (create if missing; its own rules win). Fill `Project state:` with one form. Tell them once Auto-save is on and can be `off`. Ask once about Teach.

```markdown
## How we work (DevCrew)

**Project state:** <Linear, project "Name"> or <docs/project-state.md>
**Teach:** off <!-- on = add a short "why this matters" to each result -->
**Auto-save:** on <!-- save finished steps and say so. off = ask first. Merging into main and going live always need your yes. -->

Talk: short, plain, answer first. Say "finished" or "not finished", which page, what happened, how you checked, the exact words to say next. Rules in `ask-the-crew`'s `references/`: `plain-talk.md`, `know-when-to-stop.md` (checking), `sound-human.md` (more than a chat reply), `web-page-copy.md`. Never invent customers, quotes or numbers.

Every session: first read the project state and `docs/v1.md`. Say if one is missing. Never start a second state copy.

Every request: start the DevCrew skill that fits, even mid-chat or if the plan seems to answer it. Tiny fix: just do it. Finish one step, name the next; don't build before the user asks. Lost: `ask-the-crew`, no new work. A mess: `back-on-track`.

One ticket, one session. "Start ticket 4": read it, say in one line what you'll build and about how long, start its "Build with" skills. Once checked and saved, suggest a new session.
Input page: `build-a-form`. Saved data: `load-data-on-screens`. Sign-up or sign-in: `add-login`.

Build what the ticket says. Unclear: ask or comment there. New ideas go to "Later". Write chat decisions in a ticket, decision record or project state before the chat ends.

Checks by change:
- Tiny (copy, styling, typo): existing tests, `wrap-up`.
- Normal: also `test-first`; screens: `plan-screens`, `write-screen-text`, `check-accessibility`.
- Login, permissions, personal data, money, or which customer sees what: also `what-could-go-wrong`, `security-check`, `check-database`.

Closing a ticket, in order: `is-it-done`; `wrap-up`; project state (Last done, Next up, milestone health); `docs/plan.html` and `docs/how-my-app-works.md` if present.

Ask first: changing goal, milestone, due date or scope; closing or deleting tickets you didn't just finish; production data, secrets, money.
```
