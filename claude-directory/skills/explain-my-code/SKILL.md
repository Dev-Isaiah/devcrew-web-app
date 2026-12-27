---
name: explain-my-code
description: 'Explain how your app works, for you or for people in the code. Say "explain my code", "how does my app work". Use automatically before a second person or agent joins, or when Claude keeps misreading the code. Start this skill first when a request matches.'
---

# Explain my code

Project rules win: update any existing architecture or onboarding doc, never add a second. First read `../ask-the-crew/references/plain-talk.md`, `project-state-source.md` and `sound-human.md` there. End with its read-back pass.

- **Owner, may not code:** fill `references/how-my-app-works-template.md`, skip the steps. `wrap-up` updates it per ticket.
- **Coder:** `docs/how-it-works.md`, 1 to 2 pages.
- **Unsure:** owner's page; offer the other in one line.

Copy the steps as a checklist and tick them off.

1. **Read** folders, entry points, schema, `docs/decisions/`, `draw-the-app` diagrams, `CLAUDE.md`. List 5 to 10 of the app's own words. Describe what code does, not what it should.
2. **Trace the main user action** in 5 to 8 numbered steps, each naming its file: screen, server, login and permission checks, database write, result shown. Cover 5 to 7 stops; mark the top 1 or 2.
3. **Write,** wording per `../write-the-readme/references/clear-words.md`. Leave out setup (README) and API lists (own page). One idea per section:
   - `<!-- Owner: <name or role> · Reviewed: <YYYY-MM-DD> -->`
   - Two-line summary in business words; if you can't, read more
   - Main parts table (part, job, where) and Mermaid diagram, also in words
   - The trace, then 5 files to read first, in order, with why
   - Rules kept on purpose, why, decision link (or helpers "fix" them)
   - Where to change things (folder, skill): screen (`build-a-component`), column (`add-a-table`), setting (`.env.example`, `write-the-readme`)
   - What a new team could break within a year
   - Known problems, odd names, glossary (one word per thing)
4. **Comment** why, not what, only where a careful reader would slip. Show the list first.
5. **Keep it true:** link diagrams, decisions, folders and searches, not lines or class names. For fast-changing detail (limits, prices, timeouts), name the config file. Copy none of it. Link from changeable to stable, never back.
6. **Test** on a fresh session or person with only doc and repo: "Where would you add a signup field?" and "What happens when an order is paid?" Wrong or slow: fix the doc. Too many warnings: the app, not the doc, likely needs the fix; tell the user.

**Report:** page, comments added (file, one line each), clashing terms for `clean-up-code`.

**Theirs to decide:** which rules are on purpose. Ask, never guess. Record new ones with `save-a-decision`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
