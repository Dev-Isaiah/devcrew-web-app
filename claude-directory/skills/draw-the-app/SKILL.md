---
name: draw-the-app
description: 'Draw a simple map of how your app fits together. Say "draw my app", "what talks to what", "show the architecture". Use automatically after pick-my-stack, or when a new part or outside service is added. Start this skill first when a request matches.'
---

# Draw the app

Draw two diagrams in `docs/architecture.md`. Project rules win: update existing diagrams in their format. First follow `../ask-the-crew/references/plain-talk.md`, then read the project state and any `pick-my-stack` card.

Copy the steps as a checklist and tick them off.

1. **List the parts** from code and config, not memory. Use env variable names, never values.
   - People: each kind of user.
   - Outside services: payments, email, login, AI.
   - Running parts: anything that runs or stores data on its own, including scheduled jobs.
   - Ask which parts share a table; code won't show it.
2. **Level 1, outside view.** One box for the app, people on one side, services on the other. Arrows use everyday words.
3. **Level 2, inside view.** One box per running part, with its technology and job. Several sites get a box each and share the backend. People and services go at the edges. Arrows say what is sent and how. Mark services the app can't work without. Most apps stop here: deeper diagrams go stale.
4. **Make both readable.**
   - Label every arrow and point it one way, with the request. Replace "uses" with what it does.
   - Add a title (level, date) and a key (shapes, colors, dashed lines).
   - Show one idea, stated first in a sentence, in about 7 to 9 boxes from top-left. Left to right means something. Split if arrows must cross.
   - No unfamiliar acronyms. Never use color alone: add a label or shape. Text contrast at least 4.5:1.
   - Describe each in words beside it, for screen readers.
5. **Save and check.** Use Mermaid and `references/architecture-template.md`. Link it from the README. Check:
   - Levels aren't mixed.
   - It matches today's code; planned parts say "planned".
   - No secrets, keys or real customer names.
   - A newcomer can explain the app from level 1 alone. Suggest the user show someone without explaining; whatever they must say aloud goes in the picture or key.

Before the first outage, draw "where it runs" (hosting, database, live copy, production vs preview). Draw one feature's call sequence only when useful. Update when a part or service changes.

**Theirs to decide:** whether to map planned parts yet.

**Next:** `what-could-go-wrong` for security risks (uses level 2), `plan-the-api`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
