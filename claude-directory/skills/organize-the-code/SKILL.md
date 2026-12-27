---
name: organize-the-code
description: 'Lay out folders so changes stay small. Say "how should I structure my project", "where should this file go". Use automatically when starting the code for a new app. Start this skill first when a request matches.'
---

# Organize the code

Project rules win: follow a `CLAUDE.md` layout and the framework's required folders. First read `../ask-the-crew/references/plain-talk.md` and the project state, including any "what matters most" and stack cards.

Copy the steps as a checklist and tick them off.

1. **List business areas** in business words. Sort: special (sets the app apart, most care), support (forms, lists; keep simple), generic (login, payments, email: wrap rented services thinly). Describe each in one sentence; "and" or "also" means two jobs.
2. **Word list per area:** key words and meanings. One word with two meanings suggests two areas. Use these exact words in folder, file and function names.
3. **Choose the shape.**
   - Default for solo and small teams: one app, deploy and database, split by feature.
   - Split by layer (UI, logic, data): tiny apps only.
   - Separate services: only when parts need different top qualities (such as huge bursts) or have separate teams. They add deploys, network failures, harder debugging. Hard to undo: record with `save-a-decision` and try one area first.
4. **Map folders and calls** with `references/folder-map-template.md`.
   - Top folders show what the app does, not the framework.
   - No giant `utils`: its code usually belongs to an area.
   - No loops: if billing uses orders, orders never uses billing. Pass events or IDs.
   - Group and name tables by area.
   - Business rules are plain functions, unaware of pages or database.
   - Share plumbing (such as dates) freely, business ideas only when stable and needed in a third place.
   - User/team identity, logging and database connection live in one shared helper, so no page has to remember them.
   - Test on the last three features: if one touched its form, route, converter and table in four different folders, the split is by layer. New features: which areas, does each piece have a home, does any area do unrelated things?
5. **Move existing code in small steps**, never all at once. Fill in the move plan. Start with the area that changes most: one pull request, no behavior change (`clean-up-code`), run tests, ship, repeat. No tests? Pin today's behavior first (`test-first`).
6. **Guard the rules.** Have `set-code-rules` add an automatic check (lint) blocking imports of another area's inner files.

**Re-run when** small changes take days, changing one area breaks another, or two people keep editing one file.

**Theirs to decide:** any split into a separate service or repo.

**Next:** write it down with `save-a-decision`, then `plan-the-api`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
