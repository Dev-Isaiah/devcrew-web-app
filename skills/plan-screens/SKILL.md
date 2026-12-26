---
name: plan-screens
description: 'Plan the screens and steps before coding. Say "what screens do I need", "sketch the flow". Use automatically before building a new screen or a flow with several steps. For one page that people fill in, use build-a-form.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: ux-designer
  level: basic
---

# Plan screens

> **In plain English:** Decide which screens exist, what each one is for and how they connect, on paper, before code makes every change slow. It is an architect's floor plan: moving a door on the plan costs an eraser; moving it after framing costs a demolition.
>
> **Use it when:** you're about to build a new screen, form, multi-step flow or dialog.
> **You get:** a screen flow doc (steps, screens, states, accessibility notes, rough wireframes, heuristics check).
> **Usually takes:** 1 to 3 hours per user goal.
> **Phase:** Design

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define flow templates, a design system's patterns, required states or where flow docs live, use those. If a flow sketch already exists for this feature, update it instead of starting a new one.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

**How to write:** before you write any words for a page, open `../ask-the-crew/references/sound-human.md` and `../ask-the-crew/references/web-page-copy.md`. Do the read-back pass before you hand it over.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Before coding any new screen, page, form, multi-step flow, dialog or popup.
- Before a usability test, to build the prototype from.
- When reviewing a pull request that adds or changes screens: compare the screens to the sketch, and update the sketch if the plan changed.

Skip it for changes that don't alter what a screen does or how people move between screens (copy tweaks, color changes). For how screens look, use `make-it-look-good`.

**"What screens do I need?" is this skill,** also for a brand-new app: list the screens for the first milestone. Does the app already have more than about 5 main sections, or do people get lost? Then list every screen and group them under a few menu names people would guess, before adding new ones.

## Workflow

Copy this checklist into the response and tick it off:

```
Screen flow progress:
- [ ] 1 Flow summary: user, goal in their words, entry, exit
- [ ] 2 Task flow: steps and decisions
- [ ] 3 Screens list: one job, one primary action, ways out
- [ ] 4 States for every screen: empty, loading, error, success, partial
- [ ] 5 Accessibility notes for every screen
- [ ] 6 Low-fidelity wireframe description for every screen
- [ ] 7 Heuristics, drop-in test and courtesy check (references/heuristics.md); fix, re-check
- [ ] 8 Open questions listed; order checked by a user or domain expert
```

### 1. Flow summary

Answer four things:
- Who is doing this?
- What are they trying to get done, in their words ("Price this for the customer so I can send it today")?
- Where do they start (entry)?
- Where do they end up (exit), including the "gave up" exit?

Link any research the flow is based on. If there is none, say the order is a guess to validate.

Take units, money and dates from where the users are, before writing any example: a shop in the US weighs dogs in pounds and writes Jan 13; one in Germany uses kilograms and 13.01. Not in the plan? Ask once and add it to the plan.

### 2. Task flow

List steps in order. Then add decisions as `IF ... -> go to ...` lines, or draw a Mermaid flowchart. Do the common path first, then branches. Mark risky spots: irreversible actions, money, deleting, sending, anything slow.

**Quick words-only sketch (a breadboard).** Before any layout, write three things in plain words: *places* (screens, pop-ups, menus you can go to), what you can *do* in each (buttons, fields, and the text people read), and *arrows* showing where each action takes you. For example: `Invoice` → [Turn on autopay] → `Set up autopay`: card details, [Save] → back to `Invoice` with "Autopay is on". Writing it this way surfaces real questions fast ("does turning it on also pay this invoice?") without arguing about looks. It answers: where does the new thing fit, how do you get to it, what are its key parts, and where does it take you? Try two or three versions; they're cheap. If the idea is really about layout, use a rough thick-marker sketch instead, too blunt to add detail to.

### 3. Screens list

One row per screen with:
- **Its type.** Most screens mainly do one of four things: **overview** (a list or grid to browse), **focus** (one item in detail), **make** (a tool to create something), or **do** (finish one task, like a form). Tag each; a screen trying to be two types usually needs splitting.
- **Its one job**, as a verb phrase ("Choose a delivery date"). If it has two jobs, consider splitting it. For forms, one question or decision per screen is a good default to start from.
- **One primary action**, labeled with what it does ("Save to quote", not "Submit").
- **Ways out:** back, cancel, close, and what happens to unsaved work.

Rules of thumb:
- Screens should be obvious at a glance (self-evident). If the idea is new or complex, it must at least be self-explanatory: a moment's thought, helped by clear names, layout and a few words, and no more. Every "huh?" costs a little patience, and the small costs add up.
- People behave in three predictable ways:
  - They scan instead of reading.
  - They click the first option that looks plausible instead of weighing them all (satisficing: "good enough" choosing).
  - They get by without understanding how things work, instead of reading instructions (muddling through).

  So: make the right path's label the first plausible match, make a wrong turn cheap to undo, and never rely on instructions being read.
- Use the user's words. Never use internal names (`record_id`, "tenant", "SKU group"), cute or marketing names, or company-specific jargon.
- Every screen has a visible name (heading), and it matches the words of the link or button that led there. A mismatch makes people wonder if they went the wrong way.
- On form, checkout and wizard (step-by-step) screens, strip navigation down to the essentials: product name, a way home or out, and any help needed to finish. Nothing should compete with finishing the form.
- Give deeper screens the same navigation care as the top ones. People spend as much time three levels down as on the first screen, and navigation bolted on later rarely fits.
- Be considerate (it keeps goodwill):
  - Show prices, fees and a way to get help up front.
  - Accept input in any reasonable format (spaces or dashes in phone and card numbers) instead of rejecting it.
  - Ask only for information this task needs.
  - Make the few things most people came to do the easiest things on the screen.
  - Save steps wherever you can.
  - When you can't do what they want, say so and apologize.
- Before anything irreversible, show a summary with a "Change" link per section, and return people to the summary after a change (a check-answers screen). Add a confirmation or undo.
- Long lists of choices slow people down: group them and offer sensible defaults.
- **Can a form be skipped?** If the app already knows or can guess it, remove the form.
- Plan for someone tired, worried or in a hurry. No screen is a dead end.
- A back link on every step. Never lose work on back.

**Phone and computer.** It's one website, so plan both sizes (details in `../fit-every-screen/references/screen-rules.md`). Every main page has its own address, and the browser's Back works everywhere.

| Size | Main navigation | Plan for |
|---|---|---|
| Phone | 3 to 5 main sections in view, the rest behind a "Menu" button | One column, most important first |
| Computer | Top bar or sidebar, always visible | More at once: a week instead of a day, a list next to the details |

For each screen, note which size its users mostly have, and what the computer version adds.

For the phone size:
1. Ask what people need on the go (a quick fact, a quick task, something about where they are now) and lead with that.
2. Strip each screen to its essence; no stacks of headers and banners before the content.
3. Make common sequences short: less typing (pickers, autofill), fewer page loads, fewer taps.

### 4. States

Every screen has more than the happy path. Describe what the user sees in each:
For the one or two actions that matter most (pay, delete, send), ask: what's the worst that can happen? What if it happens when it shouldn't, doesn't happen when it should, or stops halfway? Then: what must the person **see** to choose safely?

| State | What it is | What to decide |
|---|---|---|
| Empty | No data yet: first use, nothing found, all cleared | What to say, and the one action that fills it |
| Loading | Waiting on data or a save | Skeleton (grey placeholder shapes) or spinner, and what stays usable |
| Error | Something failed: bad input, network, server, permission | Plain words: what happened and how to fix it; keep what they typed |
| Success | The ideal: full data, task done | How they know it worked, and where they go next |
| Partial | Some data, or some parts failed | What's missing, and how to complete it |

Also consider where relevant: no permission, offline or slow network, very long content, and a session that expires mid-task.

### 5. Accessibility notes

Accessibility means people using a keyboard, screen reader, zoom or other aids can still use the screen. Per screen:
- Keyboard: tab order, how to select, how to close (Escape), no traps.
- Focus: where it lands when the screen or dialog opens, and where it returns on close.
- Anything shown by color also needs text or a shape.
- Targets (things you click or tap) at least 24 by 24 CSS pixels (bigger for touch), or well spaced.
- Labels for icon-only buttons. "Change" links need hidden text saying what they change.
- Status messages (saved, errors, results count) announced to screen readers.
- Still works at 200% zoom and on a narrow screen.
- Reading order (the order a screen reader speaks things) matches the visual order.
- Every form field has a label tied to it, not just placeholder text.
- A "Skip to main content" link where there is repeated navigation before the content.
- Put the key word first in links, headings and buttons. Screen reader users scan by ear and often skip on after the first few words.

The biggest accessibility win comes first, though: remove what confuses everyone. A problem that slows a sighted mouse user is harder still to recover from without seeing the screen.

### 6. Low-fidelity wireframe description

For each screen, describe regions top to bottom in plain text: heading, supporting text, main content (list, form fields, table), primary action, secondary links. No colors, fonts or pixel sizes; that's `make-it-look-good`'s job.

Even in plain text, plan the visual hierarchy:
- **Prominence follows importance.** Mark the one or two most important things. Everything else is quieter.
- **Related things are grouped, and nesting shows what belongs to what.** A section heading sits above and spans everything in its section, never things outside it.
- **Clear areas.** Someone glancing should be able to point and say "that's navigation, that's the list, that's the action".
- **Obvious clickables.** Anything that can be clicked looks clickable; nothing else does.
- **Conventions first.** Use the standard pattern (a search box with a "Search" button, tabs that look like tabs) unless yours is clearly better and needs no learning.
- **Treat everything as noise until it earns its place.** Busy screens and lots of tiny dividers both wear people down.
- **"You are here" cues are strong, not subtle.** Mark the current section with two differences (for example weight and a marker), not a faint tint.

Example:

```
S2 Choose options
- Heading: "Choose desk options"
- Progress: "Step 2 of 4"
- Grouped list of options (5 most common shown first, "Show all" below)
- Selected items: outline + "Selected" label
- Primary: Continue · Secondary: Back · Close (asks to save draft)
```

For flows where a few screens change content in place (configurators, dashboards), draw a wireflow: small wireframes joined by arrows labeled with the click that causes each change.

### 7. Heuristics check

1. Walk every screen and state through the 10 heuristics in `references/heuristics.md`.
2. Run its drop-in test on a few screens deep in the flow, and its courtesy check.
3. Log each problem with the heuristic number (or "trunk" or "courtesy") and a severity from 0 to 4.
4. Fix the sketch, then re-check until no severity 3 or 4 problems remain.

### 8. Open questions

List what you don't know ("Do users think in this order?"). Have a real user or domain expert check the step order before anyone builds a clickable prototype or code.

## Output

Fill `references/screen-flow-template.md` and save it next to the feature (for example `docs/flows/<flow-name>.md`, or wherever the project keeps design docs), so later reviews can compare screens against it. If the project has a plan page (`docs/plan.html`), make its path match these screens (`../plan-the-build/references/plan-page.md`).

In chat, show the screens as a short list, one line each: the name and its one job. The full flow stays in the file.

## Common mistakes

- **Designing in code first.** Moving a step in code costs hours; on the sketch, seconds.
- **Only drawing the happy path.** Real users hit slow networks, empty lists and failures.
- **Screens with two jobs.** Split them or make one clearly primary.
- **Internal names in the interface.**
- **Boxes before words.** List what each screen has to say first. Acting it out helps: one person is the app, one is the customer. What the customer says becomes the buttons.
- **Accessibility as a final polish.** Keyboard and focus decisions belong in the sketch.
- **Assuming people arrive at the front door.** Links, notifications and bookmarks drop people onto deep screens. Each one must say where they are on its own.
- **Reinventing a convention** because it feels plain. Familiar patterns cost users nothing to learn.
- **Treating the heuristics check as the judge.** It flags; people decide trade-offs.

## Stays human

Claude drafts the flow, fills in states and flags heuristic problems; people decide:
- The final step order and what to cut.
- Whether a finding is worth fixing now.
- Trade-offs between speed for the user and accuracy or safety of the result.
- Sign-off from whoever owns the product or the customer relationship.

## Next step

- Flow agreed, nobody has seen it yet → `make-a-mockup`. Say: "Show me what it would look like." Then `watch-users-try` on it before building.
- No tickets for these screens yet → `plan-the-build` to turn screens into tickets.
- Ready to build → the skill for each screen: `build-a-form` where people type or choose, `load-data-on-screens` where saved things are shown, `build-a-component` for one reusable piece. Write that skill's name next to each screen in the flow doc (and on the ticket's "Build with" line), so it starts at the right moment.
- Screens built → `make-it-look-good` for the visual pass, `write-screen-text` for the words, `check-usability` for a review without users, and `check-frontend-code` for the code.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
