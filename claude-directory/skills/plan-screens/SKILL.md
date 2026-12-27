---
name: plan-screens
description: 'Plan the screens and steps before coding. Say "what screens do I need", "sketch the flow". Use automatically before building a new screen or a flow with several steps. For one page that people fill in, use build-a-form. Start this skill first when a request matches.'
---

# Plan screens

Project rules win (flow templates, design system, required states, where docs live). Update any existing sketch. First read `../ask-the-crew/references/plain-talk.md` and the project state. Teach only if asked or the project notes say `Teach: on`. Before writing page words, open `sound-human.md` and `web-page-copy.md` in the same folder; do the read-back pass before handover.

Use before any new screen, form, flow, dialog or usability test, and in reviews that change screens (compare with the sketch and update it). Skip copy or color tweaks. New app: list the first milestone's screens. Over about 5 main sections, or people get lost: first list every screen and group them under a few guessable menu names.

Copy the steps as a checklist and tick them off. Fill `references/screen-flow-template.md`.

1. Summary. Who, goal in their words, entry, exit. Link research or mark the order a guess. Use local units, money and dates; if unknown, ask once and note it in the plan.
2. Task flow. Common path first, then `IF ... go to ...` branches or a Mermaid flowchart. Mark risky spots: irreversible, money, delete, send, slow. Before layout, list each place, what people do and read there, and where actions lead. Sketch 2 or 3 rough versions.
3. Screens list. For each:
   - Type: overview (browse), focus (one item), make (create) or do (finish a task). Two types or jobs: split, or make one primary.
   - One job as a verb phrase. Forms: start from one question per screen.
   - One primary action that says what it does ("Save to quote", not "Submit").
   - Ways out, what happens to unsaved work, main size, computer extras.
4. States. Every screen: empty (what to say, the one action that fills it), loading (what stays usable), error (bad input, network, server: what happened, how to fix it, input kept), success (how they know, where next), partial (what's missing, how to finish). Where relevant: no permission, offline or slow, long content, session expired. For the 1 or 2 key actions: what if one happens wrongly, never happens or stops halfway? What must people see to choose safely?
5. Accessibility. Remove what confuses everyone, then fill every template line per screen.
6. Wireframes in text. List what the screen must say, then draw regions top to bottom; no colors, fonts or pixel sizes. Act it out as app and customer; the customer's words become the buttons. Join in-place changes by the click that causes them.
   - Make the 1 or 2 key things stand out. Cut noise and dividers. Group related things under their own heading.
   - Only clickable things look clickable, and all do. Use standard patterns unless yours is clearly better.
   - Mark "you are here" in two ways, not a faint tint.
7. Check. Run `references/heuristics.md`.
8. Open questions. Have a real user or domain expert check the step order before any clickable prototype or code.

## Screen rules

- Obvious at a glance; new or complex screens, after a moment.
- People click the first plausible option. Make it right, and wrong turns cheap to undo. Never rely on instructions.
- Users' words only: no internal names, cute names or jargon.
- Headings match the link or button that led there.
- Form, checkout and wizard screens: strip navigation down to product name, a way home or out, and needed help.
- Give deep screens the same navigation care as top ones; links land there, so each must say where people are.
- Show prices, fees and help up front. Accept any reasonable input format. Ask only what the task needs. If you can't do what they want, say so and apologize.
- Before anything irreversible: a summary with a "Change" link per section that returns to it, plus confirmation or undo.
- Group long choices; set sensible defaults. Skip forms the app can already answer or guess.
- Plan for tired, worried or hurried people. No dead ends: every step has a back link that keeps work.

Plan both sizes (details: `../fit-every-screen/references/screen-rules.md`). Main pages have their own address; browser Back always works.
- Phone: 3 to 5 main sections in view, the rest behind "Menu". One column, key and on-the-go needs first. No stacked banners, less typing (pickers, autofill), fewer loads and taps.
- Computer: top bar or sidebar always visible; show more at once.

## Output

Save the flow next to the feature (such as `docs/flows/<flow-name>.md`). If `docs/plan.html` exists, match its path to these screens (`../plan-the-build/references/plan-page.md`). In chat: one line per screen, name and job.

**Theirs to decide:** step order and cuts, which findings to fix now, speed against accuracy or safety, sign-off by the product or customer owner.

**Next:** not seen yet: `make-a-mockup` ("Show me what it would look like."), then `watch-users-try` before building. No tickets: `plan-the-build`. Ready to build: `build-a-form` (input), `load-data-on-screens` (saved data) or `build-a-component` (reusable piece); name it per screen in the flow doc and the ticket's "Build with" line. Built: `make-it-look-good`, `write-screen-text`, `check-usability`, `check-frontend-code`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
