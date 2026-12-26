---
name: build-a-component
description: 'Build one reusable screen piece (button, card, modal). Say "make a component", "reusable card", "make a modal". Use automatically when a screen needs a new piece, or the same screen code appears twice.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: frontend-engineer
  level: basic
---

# Build a component

> **In plain English:** A component is a Lego brick for screens. Build the brick once, properly, with every way it can look, and every screen can snap it in. Copy-pasting the same chunk instead means fixing the same bug in five places.
>
> **Use it when:** a screen needs a new UI piece, or you notice the same screen code twice.
> **You get:** the component, its options, a view of every state, and tests.
> **Usually takes:** 20 to 90 minutes.
> **Phase:** Build

**Project rules win.** Use the project's UI kit, design tokens and folder layout (`pick-colors-and-fonts`, `organize-the-code`). If the kit already has this piece, use or extend it rather than building a new one.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**Look up current APIs.** Check the framework's current docs (Context7 for React, Vue, Svelte and others) before writing framework code.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Workflow

```
Component progress:
- [ ] 1 Checked it doesn't already exist
- [ ] 2 Named it and listed its options (props)
- [ ] 3 Listed every state
- [ ] 4 Built it with design tokens
- [ ] 5 Keyboard, screen reader and tap size checked
- [ ] 6 Every state shown on one page or story
- [ ] 7 Tests for behavior
```

### 1. Does it exist already?

Search the project and the UI kit. Two versions of one button is a bug factory.

### 2. Name and options

Name it after what it is (`PriceTag`, `UserAvatar`), not where it's used (`HomePageThing`). Keep the options few and simple: a deep component (simple outside, does real work inside) beats a shallow one with 20 settings. Pass data in; don't let a small component fetch its own data or know about the whole app.

### 3. Every state

Fill this table before coding. Missing states are where screens look broken.

| State | Example |
|---|---|
| Default | Normal look |
| Hover / pressed | Mouse over, finger down |
| Focused | Reached by Tab key |
| Disabled | Can't be used right now, with a reason nearby |
| Loading | Waiting on something |
| Empty | Nothing to show |
| Error | Something failed |
| Long content | Very long name, big numbers, translated text |
| Small and large screens | Phone width, computer width, 200% zoom |

### 4. Build

- Colors, spacing, fonts and corner sizes from design tokens, never hard-coded values (`pick-colors-and-fonts`).
- Use the real native element where one exists: a `<button>` for buttons, a link for navigation, the browser's own date picker and select. Why: they come with keyboard and screen reader support for free.
- No business rules inside (prices, permissions). Those live on the server.
- **One value for "what's happening"** (`resting`, `working`, `worked`, `failed`), not several yes/no flags. Flags can say "loading" and "failed" at once.
- Icon-only part? Make it complain during development when its label is missing.
- A switch or toggle: change its state **or** its label, never both. "Mute, pressed" is clear. "Unmute, pressed" is a riddle.
- In lists, use the record's own id as the key, not its place in the list. Otherwise typed text jumps to the wrong row.
- **Who owns the state.** Let the parent control it when it needs to (pass `value` and `onChange`), and let the component manage it itself when the parent doesn't care. Supporting both (controlled or uncontrolled) is the friendliest option for things like toggles, tabs and accordions.
- **Pieces that belong together** (tabs, accordion, menu): build them as a set that shares state behind the scenes (`<Tabs><Tab/>…</Tabs>`) instead of one component fed a big `items` array. Screens can then add a divider or a custom item without hacks.
- **Bundles of handlers** (drag and drop, `aria-*` sets): hand them out through a function that merges the caller's own handlers with the built-in ones, so overriding one doesn't silently drop required behavior (like `preventDefault`).
- **Big or rarely shown parts** (heavy sidebar, chart, editor): load them only when shown, with a small placeholder shaped like the real thing while they load. Put the loading boundary tightly around that part, never around the whole screen.

#### If the project uses React

Check the current React docs first; these change.
- **Speed:** don't sprinkle `memo`, `useMemo` and `useCallback` everywhere. If the project uses React Compiler, it does this automatically. Otherwise memoize only after measuring: an expensive calculation (sorting thousands of items), or a function or object passed to a child that is itself memoized and slow to draw. Memoizing a simple value, or a handler on a plain `<button>`, costs more than it saves. A memoized child still redraws when its context changes or when it gets a fresh array, object or inline function each time.
- **State:** `useState` for simple values. `useReducer` when several values change together or the rules get tricky: the rules move into a plain function you can test alone.
- **Sharing logic:** a custom hook (`useWindowSize`) rather than wrapper components or render-prop functions.
- **Refs:** in React 19, `ref` is a normal prop; `forwardRef` isn't needed for new components.
- **Server vs client components** (Next.js and similar): keep components on the server by default; mark only the interactive part `"use client"` (anything with state, effects, or `onClick`), so less code ships to the browser. Props passed from server to client must be plain data, not functions. A client component can't import a server one, but can receive it as `children`. Never hold per-user state in server module memory: it's shared by everyone.

### 5. Access check

- Works with keyboard alone: Tab to reach, Enter or Space to use, Escape closes popups, focus is visible.
- Has a name a screen reader can say (visible label or accessible label for icon buttons).
- Tap targets at least 24 by 24 CSS pixels; aim for 44 by 44 on things people tap often.

Deeper checks: `check-accessibility`.

### 6. Show every state

Put each state on one page (a Storybook story, a preview screen, or a dev-only route). This is how you and reviewers see it all at a glance.

### 7. Test behavior, not looks

Test what it does: clicking calls the handler, disabled doesn't, Escape closes the modal. Use the project's test tools (`test-first`).

## Common mistakes

- **Copy-paste instead of a component.**
- **Only the happy state.** No loading, empty or error look.
- **A clickable `div`.** Keyboard and screen reader users can't use it.
- **Too many options.** If it needs 15 settings, it's probably 2 components.
- **Memoizing everything "for speed".** It adds work and often doesn't stop redraws anyway. Measure first.
- **A loading spinner over the whole screen** while one small part loads.

## Stays human

- Deciding how it should look when the design doesn't say.

## Next step

- Forms → `build-a-form`. Showing server data → `load-data-on-screens`. Review → `check-frontend-code`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
