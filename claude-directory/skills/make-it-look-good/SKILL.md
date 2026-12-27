---
name: make-it-look-good
description: 'Clean up how a screen looks. Say "make this look better", "this looks off", "clean up the styling". Use automatically when building or styling UI, or before a demo, usability test or release. Start this skill first when a request matches.'
---

# Make it look good

First read `../ask-the-crew/references/plain-talk.md` and the project state. Before writing page words, read `../ask-the-crew/references/sound-human.md` and `web-page-copy.md` beside it; do the read-back pass.

**Project rules win**, except over accessibility minimums (WCAG AA). Never invent colors, sizes or components beside them. Flag conflicts, never pick silently.

Use when styling UI, reviewing a UI pull request, or before a demo, usability test or release. Flow unproven: `plan-screens` first. No theme: `pick-colors-and-fonts` first. Full accessibility audit: `check-accessibility`. Phone and computer sizes: `fit-every-screen`.

Copy the steps as a checklist and tick them off.

1. **Find the rules.** Read the design system, brand doc, token file, component library and any UI skill. None? Use Stronghold (`../pick-colors-and-fonts/references/default-look/`) or draft a small token set; get the user's approval before styling.

2. **Hierarchy, in grayscale first.**
   - Pick the most important thing, then the second. Quiet competitors before making it louder.
   - Page too full: try titled sections, tabs, fold-open parts, then a side panel. Stop at the first that works.
   - Use 2 or 3 text colors (dark main, grey secondary, lighter grey least) and 2 weights (400 to 500, 600 to 700), never under 400. Try weight and color before size. Levels differ in at least two properties. Heading size needn't follow HTML level.
   - One solid primary action per screen or section; secondary outlined or subtle; tertiary like links. Destructive is big and red only as the screen's main job; otherwise confirm at the next step.
   - Strongest brand color only for main action, key heading, selected states. Status is a badge or label, never button-shaped.
   - Drop labels when the value explains itself; otherwise quiet label, loud value. Soften heavy icons. Widen faint borders, don't darken.

3. **Spacing.**
   - One scale built from 16 px, such as 4, 8, 12, 16, 24, 32, 48, 64, 96, 128: steps at least about 25% apart, line height included.
   - More space between groups than within; labels closest to their input. Keep Back/Next away from Edit/Delete. Split long forms into labeled sections or steps.
   - Separate with space, background or soft shadow before borders. Start generous, then remove. Asked to fill empty space? First explain what it does.
   - Align edges, one text alignment per component. Cards in a row: same image size, actions at the bottom.
   - Phone layout first (about 390 px, no sideways scroll), then a real computer layout with `max-width`. Sidebars may be fixed; main content flexes. On small screens shrink headings more than body; button padding needn't follow font size.

4. **Type.**
   - Small size scale in `rem`, never `em`, so browser font settings work. Body 16 to 18 px equivalent.
   - Lines 45 to 75 characters (`65ch`). Line height about 1.5 for small or narrow text, up to 2 for very wide, near 1 for big headlines.
   - Left-align; center only 2 or 3 lines; right-align table numbers. Mixed sizes share a baseline.
   - Letter spacing: default, slightly tighter on big headlines, wider on ALL CAPS.
   - Two typefaces only if clearly different. Monospace only where the project says.
   - Body links keep a non-color cue such as an underline. Busy app screens can use weight or a darker color.

5. **Color.**
   - Palette tokens only: 8 to 10 greys (slight brand tint), 1 or 2 brand colors, red danger, yellow warning, green success, preset shades. No `lighten()` or `darken()`. Mostly neutrals, accent least (60/30/10).
   - On colored backgrounds, use a shade of that hue, not grey or see-through white text. White fails? Dark text on a light tint.
   - Never color alone for meaning; add text, icon, outline or shape.
   - Measure contrast before spreading a pair: normal text 4.5 to 1; large text (18 pt, or 14 pt bold), icons, input borders, focus rings and meaningful graphics 3 to 1. Colors failing as text are for fills and outlines only.
   - Text on photos needs an overlay, darker or tinted image, or solid backing; measure at the lightest or busiest part.

6. **States, depth, images.**
   - Style every state in `../add-feedback/references/states-checklist.md`. Disabled text stays readable and says why if unclear.
   - Restyle focus rings, never remove them. Sticky bars and overlays must not hide focus.
   - Targets at least 24 x 24 CSS px (or 24 px circles centered on each don't overlap; inline links exempt), about 44 x 44 for frequent ones, spaced, in thumb reach.
   - Light from above: raised things get a lighter top edge and dark shadow below; pressed-in the reverse. About 5 shadow steps, stronger means closer: small buttons, medium dropdowns, large dialogs.
   - Real photos from the start, user images in fixed, cropped boxes. Icons at drawn size (or inside a colored shape). Crop or simplify big screenshots.
   - Lists, tables and cards get error and empty states: picture or icon, one sentence, one action, no useless tabs or filters.
   - Optional, last: selectable cards for long radio lists, icon bullets, brand-colored checkboxes, accent borders.

7. **Tokens.** Keep them in one place. Search changed files for hex, `rgb(`, `hsl(`, hard-coded `px` and values like `[13px]` (unless allowed). Use the nearest token or flag it. Ask before adding one. Don't bring back a removed default palette. Reuse shared components, not near copies.

8. **Check** every rule above on the rendered screen, in every theme. Mark pass, fail or n/a; fix and rerun all until it passes. Also:
   - Squint: primary element and action still stand out.
   - Keyboard alone works; focus order logical, always visible.
   - Usable at 200% zoom. Nothing cut off or overlapping at line height 1.5, paragraph spacing 2, letter 0.12, word 0.16 times font size.
   - Words sound like stock copy? Say so; styling can't hide it.

**Report:**

```
UI polish report: <screen or component>
Project rules used: <files, or none found>
Changed and why: <by section>
Contrast measured: <pair, ratio, pass/fail>
Raw values with no matching token: <list or none>
Conflicts (project rule vs accessibility): <list or none>
Open decisions for a person: <list or none>
```

**Theirs to decide:** brand or design system changes, sign-off on customer-facing screens, brand versus accessibility conflicts, looks versus speed and effort.

**Next, in order:** `check-accessibility`, `check-frontend-code`, `wrap-up`. Same part styled differently across screens: `build-a-component`. Proof people can use it: `watch-users-try`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
