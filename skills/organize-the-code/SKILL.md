---
name: organize-the-code
description: 'Lay out folders so changes stay small. Say "how should I structure my project", "where should this file go". Use automatically when starting the code for a new app.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: software-architect
  level: advanced
---

# Organize the code

> **In plain English:** Arrange your code like a well-run kitchen: stations by dish (salads, grill, desserts), not by tool (all knives here, all pans there). When the menu changes, one station changes. Keep it all in one kitchen until a station truly needs its own building.
>
> **Use it when:** starting the code, or when every change touches files all over the place.
> **You get:** a folder map, rules for what may call what, and a move plan for existing code.
> **Usually takes:** 30 to 90 minutes.
> **Phase:** Plan, Build, Maintain

**Project rules win.** Frameworks have required folders (routes, pages, app). Keep those exactly; organize your own code within the framework's rules. If `CLAUDE.md` sets a layout, follow it.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`). Read the "what matters most" card and stack card if they exist.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Workflow

```
Organize progress:
- [ ] 1 Listed the business areas and sorted them (special / support / generic)
- [ ] 2 Wrote one word list per area
- [ ] 3 Chose the shape (default: one app split by feature)
- [ ] 4 Drew the folder map and the calling rules
- [ ] 5 For existing code: a small-steps move plan
- [ ] 6 Added an automatic check for the rules (with set-code-rules)
```

### 1. Find the business areas

List what the app does in business words, not tech words: catalog, orders, payments, accounts, notifications, reports. Sort them:
- **Special sauce:** what makes your app different. Most care here.
- **Support:** simple forms and lists. Keep simple.
- **Generic:** login, payments, email. Thin wrappers around rented services.

### 2. One word, one meaning per area

For each area, list its key words and what they mean. If one word means two things ("order" as a cart vs a paid order, "lead" in marketing vs sales), that is a sign of two areas. Use these exact words in folder, file and function names.

### 3. Choose the shape

| Shape | When |
|---|---|
| **One app, split by feature (modular monolith)** | Default for solo and small teams. One deploy, one database, folders by area |
| One app, split by layer (UI, logic, data) | Tiny apps only. Every feature change touches every layer |
| Separate services | Only when parts need different top qualities (one part must handle huge bursts, the rest doesn't), or separate teams own them. Costs: more deploys, network failures, harder debugging |

Splitting into services is hard to undo. If you think you need it, write it down with `save-a-decision` and try it on one area first.

### 4. Folder map and calling rules

Use the template in `references/folder-map-template.md`. Rules:
- Each area gets one folder with everything it needs (screens, logic, data access, tests).
- Each area exposes a small public entry file. Other areas use only that, never its inner files.
- Shared code goes in `shared/` and must not depend on any area.
- No loops: if billing uses orders, orders must not use billing. Pass events or IDs instead.
- In the database, keep each area's tables grouped and named by area, so a later split is possible.

- The top folders should show what the app **does** (bookings, invoices, reviews), not which framework it uses.
- Describe each area in one sentence. If the sentence needs "and" or "also", it is doing two jobs.
- Rules about the business (who may cancel, what a late fee is) sit in plain functions that know nothing about pages or the database.
- Share plumbing (dates, money formatting) freely. Share business ideas only when they are stable and a third place needs them; copying twice is cheaper than a wrong shared piece.
- Reading who the person is and which team they belong to, logging, and the database connection live in **one** shared helper, so no page has to remember them.

**Test the map on real changes.** Take your last three features. If one touched the form, the route, the converter and the table in four different folders, the grouping is by layer, not by what the app does. For each new feature ask: which areas does it touch, does each new piece have a home, and does any area now do unrelated things?

### 5. Existing code: move in small steps

Never move everything at once. Pick the area that changes most. Move it in one pull request with no behavior change (`clean-up-code`), run tests, ship. Repeat. If there are no tests around the moved code, write a few that pin what it does today first (`test-first`).

### 6. Guard the rules

Rules nobody checks get broken in a week. Ask `set-code-rules` to add an automatic check (for example a lint rule that blocks importing another area's inner files).

## Warning signs to re-run

- A small change takes days.
- Changing one area breaks another.
- Two people keep editing the same file.

## Common mistakes

- **Microservices on day one.** Network calls fail in ways function calls never do.
- **A giant `utils` folder.** Code with no home usually belongs to an area.
- **Reaching inside other areas.** It feels quick and slowly glues everything together.

## Stays human

- Splitting anything into a separate service or repo.

## Next step

- Guard the rules → `set-code-rules`. Write it down → `save-a-decision`. Plan how areas talk to the outside → `plan-the-api`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
