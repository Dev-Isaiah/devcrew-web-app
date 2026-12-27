---
name: build-a-component
description: 'Build one reusable screen piece (button, card, modal). Say "make a component", "reusable card", "make a modal". Use automatically when a screen needs a new piece, or the same screen code appears twice. Start this skill first when a request matches.'
---

# Build a component

Project rules win: use its UI kit, design tokens and folders (`pick-colors-and-fonts`, `organize-the-code`). First follow `../ask-the-crew/references/plain-talk.md` and read the project state. Check framework docs (Context7) before coding.

Copy the steps as a checklist and tick them off.

1. **Does it exist?** Search the project and UI kit. Use or extend what's there.
2. **Name it** for what it is (`PriceTag`), not where it's used. Few, simple options; 15 probably means 2 components. Pass data in; don't fetch it or know the whole app.
3. **List every state before coding:** default, hover/pressed, focused, disabled (reason nearby), loading, empty, error, long names, numbers and translations, phone and computer, 200% zoom.
4. **Build.**
   - Take colors, spacing, fonts and corners from tokens.
   - Use native elements: `<button>`, links to navigate, browser date picker and select. Never a clickable `div`.
   - Keep business rules (prices, permissions) on the server.
   - Use one status value (`resting`, `working`, `worked`, `failed`), not flags that can clash.
   - Icon-only: warn in development if unlabeled.
   - Toggle: change state or label, never both.
   - List keys: the record's id, not position, or typed text jumps rows.
   - Let parents control toggles, tabs and accordions (`value`, `onChange`), else self-manage.
   - Build tabs, accordions and menus from pieces sharing state (`<Tabs><Tab/></Tabs>`), not an `items` array, so screens can add their own.
   - Share handler or `aria-*` bundles through a function that merges the caller's handlers, so `preventDefault` isn't lost.
   - Load heavy or rarely shown parts when shown. Wrap only them, not the screen, in a same-shaped placeholder.
5. **Check access.** Tab reaches it, Enter or Space uses it, Escape closes popups, focus shows. Screen readers say its name. Tap targets: at least 24 by 24 CSS pixels, 44 by 44 if frequent. Deeper: `check-accessibility`.
6. **Show every state** on one page: Storybook, preview screen or dev-only route.
7. **Test behavior, not looks** (`test-first`): clicks work, disabled blocks them, Escape closes.

**React**
- Without React Compiler, add `memo`, `useMemo` or `useCallback` only after measuring, for expensive work or props to a slow memoized child. Context changes and fresh arrays, objects or functions still redraw it.
- Use custom hooks to share logic, and `useReducer` when several values change together or rules get tricky.
- React 19: pass `ref` as a prop, not `forwardRef`.
- Next.js and similar: server components by default, `"use client"` only on the interactive part. Pass it plain data, not functions; it takes server components as `children`, never by import. Never keep per-user state in server module memory: everyone shares it.

**Theirs to decide:** looks the design doesn't specify.

**Next:** `build-a-form`, `load-data-on-screens`, `check-frontend-code`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
