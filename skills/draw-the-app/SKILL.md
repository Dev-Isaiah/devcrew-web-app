---
name: draw-the-app
description: 'Draw a simple map of how your app fits together. Say "draw my app", "what talks to what", "show the architecture". Use automatically after pick-my-stack, or when a new part or outside service is added.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: software-architect
  level: intermediate
---

# Draw the app

> **In plain English:** Make a map of your app like a map of a city: first the whole city and the roads in and out, then zoom in to the neighborhoods. Two zoom levels are enough for most apps. Every map needs a key so people read it the same way.
>
> **Use it when:** the stack is picked, a part is added, or someone new needs to understand the app.
> **You get:** two diagrams (outside view and inside view) in `docs/architecture.md`.
> **Usually takes:** 20 to 40 minutes.
> **Phase:** Plan, Build, Anytime

**Project rules win.** If the project already has architecture diagrams or a docs folder, update those in their format instead of starting new ones.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`). Read the stack card from `pick-my-stack` if it exists.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Workflow

```
Draw progress:
- [ ] 1 Listed people, outside services and running parts (from code, not memory)
- [ ] 2 Drew the outside view (level 1)
- [ ] 3 Drew the inside view (level 2)
- [ ] 4 Labeled every arrow and added a key
- [ ] 5 Saved, linked, and checked against the review list
```

### 1. List what is really there

Read the code and config, not just what people remember: package files, environment variable names (not their values), API routes, database connection, outside SDKs, background job setup. List:
- **People:** each kind of user (customer, admin, guest).
- **Outside services:** payments, email, login provider, AI model, maps, analytics.
- **Running parts:** anything that runs or stores data on its own: web app, admin page, API server, serverless functions, database, file storage, queue, scheduled jobs.

### 2. Level 1: the outside view

Your app is one box in the middle. People on one side, outside services on the other. Every arrow says what happens in plain words: "pays with", "sends email through", "signs in with". Anyone, even a non-developer, should understand it.

### 3. Level 2: the inside view

Open the box. Show each running part as its own box, with its technology in small text ("Web app: Next.js", "Database: Postgres"). Arrows say what is sent and how: "reads and writes orders (SQL)", "calls API (HTTPS, JSON)". Keep people and outside services on the edges.

More than one site (say, a customer site and an admin page)? Show each as its own box talking to the shared backend.

Under each box, one line on its job. Read every arrow aloud as a sentence: "Web app *saves bookings in* Database". If the only word that fits is "uses", you don't know yet what it does; look it up. Mark which outside services the app can't work without, and which it can.

Stop here for most apps. Deeper diagrams (inside one part, or down to code) go stale fast. Draw one only if it earns its upkeep.

### 4. Arrows and key

- Every arrow has a label and points one way (the direction of the request).
- Add a key: what box shapes and colors mean, what dashed lines mean.
- Title each diagram with its level and the date.
- One idea per diagram: say the story in a sentence first, leave out what doesn't serve it, and stay near 7 to 9 boxes. Left to right should mean something, such as time or distance from the user. No crossing arrows; if you can't avoid them, split the diagram.
- Spell words out on labels; skip acronyms the reader may not know. Never use color alone to carry meaning (some readers can't tell colors apart): pair it with a label or shape, and keep text contrast at least 4.5:1.
- Put the starting point top-left, where readers look first.
- Next to the diagram, say in words what it shows, so screen-reader users and people skimming get it too.

### 5. Save and check

Write both diagrams as Mermaid in `docs/architecture.md` (template: `references/architecture-template.md`). GitHub shows Mermaid as pictures. Link it from the README. Run the review list in the template.

**Test it:** hand the picture to someone without explaining. Whatever you have to say aloud belongs in the picture or the key.

Draw "where it runs" (hosting, database, which copy is live) **before** the first outage; that's when you need it.

Optional extras, only when useful: a "how one feature flows" diagram (a sequence of calls for one feature), or a "where it runs" diagram (production vs preview).

## Common mistakes

- **Mixing zoom levels.** A database table next to "Stripe" on the same diagram confuses everyone.
- **Unlabeled arrows.** An arrow without words could mean anything.
- **Drawing what you wish existed.** Draw what the code does today; mark planned parts as planned.
- **Shared database, hidden link.** Two parts that quietly use the same table are connected, and no code search shows it. Ask.
- **Never updating.** Update when a running part or outside service is added or removed.

## Stays human

- Whether a planned part belongs on the map yet.

## Next step

- Check for security risks → `what-could-go-wrong` (reuse level 2 as the data flow picture). Plan the API between the parts → `plan-the-api`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
