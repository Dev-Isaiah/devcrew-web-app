---
name: explain-my-code
description: 'Explain how your app works, for you or for people in the code. Say "explain my code", "how does my app work". Use automatically before a second person or agent joins, or when Claude keeps misreading the code.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: technical-writer
  level: basic
---

# Explain my code

> **In plain English:** A building has blueprints and a "you are here" map in the lobby. This is the lobby map for your code: the main rooms, the hallway a request walks through, and which doors to open first. It's not the blueprint of every wire.
>
> **Use it when:** someone new (a person or an AI) is about to work in the code, or keeps getting lost in it.
> **You get:** `docs/how-it-works.md` (one to two pages) and a few "why" comments in the code.
> **Usually takes:** 45 to 90 minutes the first time; 10 minutes to refresh after big changes.
> **Phase:** Build (refresh in Maintain)

**Project rules win.** If the project's `CLAUDE.md` or docs already have an architecture or onboarding doc, update that one instead of starting a second.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

**How to write:** before you write anything people will read, open `../ask-the-crew/references/sound-human.md`. Do its read-back pass on the draft before you hand it over.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Where this fits

| Skill | Answers |
|---|---|
| `draw-the-app` | What the parts are and how they talk, as diagrams |
| `save-a-decision` | Why one big choice was made |
| `explain-my-code` (this) | How to find your way around and change things safely |
| `write-the-readme` | How to get it running |

Link to the diagrams and decisions; don't copy them. One fact lives in one place.

## Two readers, two pages

| Who asks | Page | How |
|---|---|---|
| **The owner,** who may not code ("how does my app work?") | `docs/how-my-app-works.md` | Fill `references/how-my-app-works-template.md`. No file names, no code words. 15 minutes. Skip the workflow below. |
| **Someone who works in the code,** a person or an AI | `docs/how-it-works.md` | The workflow below |

Can't tell? Make the owner's page, and offer the other in one line. The owner's page is updated by `wrap-up` after each ticket, so the person always knows what their app does and can answer questions about it.

## Workflow

```
How-it-works progress:
- [ ] 1. Read before writing
- [ ] 2. Trace one real request end to end
- [ ] 3. Write docs/how-it-works.md from the template
- [ ] 4. Add "why" comments where code surprises
- [ ] 5. Keep it evergreen
- [ ] 6. Test it on a fresh reader
```

### 1. Read before writing

Read the folder structure, entry points (routes, pages, API handlers, background jobs), the database schema, `docs/decisions/`, the `draw-the-app` diagrams if they exist, and `CLAUDE.md`. List the 5 to 10 words the app uses for its own things (for example "workspace", "seat", "invoice"). These are the glossary.

### 2. Trace one real request end to end

Pick the most important thing a user does (sign up, place an order, save a note). Follow it through the code: the screen, the call it makes, the server code that handles it, the checks it passes (login, permission), the database write, what comes back, and what the user sees. Write it as 5 to 8 numbered steps, each naming the file. This one walk teaches more than a list of every folder. Keep the tour to 5 to 7 stops, and mark the one or two parts that matter most.

### 3. Write `docs/how-it-works.md`

Use `references/how-it-works-template.md`. Rules (each with its why):

- **Start with what the app does in business words,** not technology. Business words change least.
- **One idea per section.** Readers absorb one concept at a time.
- **"Read these 5 files first",** in order, with one line on why each. That's the guided tour.
- **"Rules we follow on purpose":** things that look odd but are deliberate ("all money is stored in cents", "never query the database from a screen component"). Link the decision record if there is one. Without this, a helper "fixes" them.
- **"Where to make common changes":** add a screen, add a database column, add a setting. Each points to the folder and the skill (`build-a-component`, `add-a-table`).
- **"What a newcomer would break":** ask "if a new team took over in a year, how might they break this by accident?" and write those answers down. It is the most useful part of the page.
- **Known problems and odd names,** in one short list, so nobody spends a day finding them again. An AI helper needs this list even more than a person does.
- **Glossary of the app's own words.** Use the same word for the same thing everywhere; mixed terms make readers doubt the doc.
- **Start with a two-line summary** of the whole app a stranger would get in an elevator ride, then go deeper. If you can't write it, you don't understand the app well enough yet.
- **A diagram for how the parts connect** (as Mermaid text so it changes with the code), with the same point said in words beside it. Word rules: `../write-the-readme/references/clear-words.md`.

This is an explanation page (Diátaxis): it helps people understand. Step-by-step setup belongs in the README; the full list of API calls belongs in its own API page.

### 4. Add "why" comments where code would surprise

Comments say **why**, not what. Add one only where a careful reader would otherwise get it wrong: a workaround for a bug in a package, a deliberate shortcut, an order that matters, a number with a reason. Keep each brief and relevant. Don't comment obvious code; a wrong comment is worse than none.

Show the list of comments you plan to add before adding them.

### 5. Keep it evergreen

Write it so it stays true for longer:
- **Link to folders and searches, not exact line numbers or class names** that get renamed. A saved code search ("files with `Invoice` in the path") survives a move; a link to line 214 doesn't.
- **No exact values that live in code** (limits, prices, timeouts). Say "see `config/limits.ts`".
- **Point from changeable things to stable things,** never the other way. The code can mention the doc's rule; the doc shouldn't mirror every detail of the code.
- **Split stable from changing:** the big picture and rules (rarely change) stay here; details that change weekly live in code, tests and the API reference.
- Add a freshness line at the top: `<!-- Owner: <name or role> · Reviewed: <date> -->`. Then anyone can see how old the page is.

### 6. Test it on a fresh reader

Ask a fresh Claude session (or a person) with only the doc and the repo: "Where would you add a field to the signup form?" and "What happens when an order is paid?" If the answers are wrong or slow, the doc has a gap.

## Output

- `docs/how-my-app-works.md` for the owner, or `docs/how-it-works.md` for people in the code
- The "why" comments added (file and one line each)
- Glossary terms that clash in the code today (same thing, two names), as a list for `clean-up-code`

## Common mistakes

- A folder-by-folder list with no request walkthrough.
- Copying the diagrams and decisions instead of linking them.
- Describing what the code should do instead of what it does. Read, then write.
- Comments that repeat the code ("increment i").
- A 20-page document nobody will update.
- Explaining something that is hard to explain. If it takes a page of warnings, the fix is usually in the app, not the doc.

## Stays human

Which rules are truly "on purpose" versus accidents. When unsure, Claude asks rather than writes a guess as a rule.

## Next step

- `save-a-decision` for any "rule we follow on purpose" that has no decision record yet.
- `clean-up-code` if the glossary found one thing with two names.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
