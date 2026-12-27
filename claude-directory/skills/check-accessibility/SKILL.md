---
name: check-accessibility
description: 'Check that people with disabilities can use a screen. Say "is this accessible", "WCAG", "ADA". Use automatically before shipping any screen or flow, or after a redesign. Start this skill first when a request matches.'
---

# Check accessibility

Run before new or changed screens ship. Project rules win; default: WCAG 2.2 A and AA. First read `../ask-the-crew/references/plain-talk.md` and the project state. Required for school, government, big-company or EU sales (`legal-check`).

Copy the steps as a checklist and tick them off.

1. Check a whole task on at least one computer and phone. Run `check-usability` or `watch-users-try` if neither has run.
2. Scan every state (errors, dialogs, menus) with axe DevTools or Lighthouse, then WAVE. Zero errors isn't a pass. Before shipping, an accessibility expert checks Claude's fixes with a screen reader.
3. Keyboard only: everything works, nothing hover-only, no traps. Focus visible, in reading order, clear of sticky headers. Scrolling boxes reachable and named. Long-menu pages have a working skip link. Hover/focus pop-ups dismissible, hoverable, stay put.
4. Zoom: 200% cuts off or overlaps nothing; 400% or 320 px gives one column, no sideways text scrolling. Largest text, wider spacing and both orientations work. Never disable zoom.
5. Contrast: text 4.5:1; large text, icons, input borders, focus rings 3:1. Never rely on color, shape, position or sound alone. Respect reduced motion; max 3 flashes a second; motion and sound can be stopped. Targets at least 24 x 24 CSS px, more for frequent actions (`fit-every-screen`). Dragging and gestures have alternatives; shake/tilt and single-key shortcuts turn off; actions fire on release. Video: captions, audio description. Audio: transcript.
6. Screen reader: do the task once. Controls have name, role, state; name includes visible label. Useful alt text. Changes announced. Title gives page, site, state. Language and its changes marked.
7. Forms: visible linked labels, required marked in words, autocomplete. Errors beside the field, announced, with the fix (`fix-error-messages`). No surprise changes on focus or input. Time limits extend or turn off. Paste and password managers work. Help and navigation stay put. Pages findable two ways. Never ask twice. Legal, money and data changes can be checked, undone or confirmed.
8. Rank and fix. Blocker: some can't finish. Serious: real difficulty. Minor: annoying.

Traps:
- Site navigation: no `menu` role, use `aria-current`. Show the menu if it fits, else label the icon "Menu". Sub-menus open on click.
- No `aria-hidden` or `opacity: 0` on focusable items. No stale hidden labels. In code, put headings before their pictures; move them with styling.
- Use `<dialog>`. Move focus only for dialogs (to heading, back to opener), failed forms, no-reload page changes.
- No silent greyed-out button: allow the press, explain. Toggles change label or state, not both. "Details" links name the row. Never wrap a whole card in a link; stretch one real link over it. New tabs only to save a half-filled form; say so.

Save as `docs/design/accessibility-<flow>.md`; blockers go on the task list:

```
# Accessibility check: <flow>, <date>, <browsers and sizes>
Scanner results: <tool>: <n> issues (fixed: <n>)
| # | Rank | Who is affected | Problem | Where | WCAG | Fix | How to recheck |
|-|-|-|-|-|-|-|-|
Not checked: <gaps>
```

Never claim "accessible" or "WCAG compliant" (that is for the user and a lawyer); say what was checked. If the app serves disabled people, pay some for `watch-users-try`.

Next: `check-frontend-code`; `run-tests-automatically` (add axe).

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
