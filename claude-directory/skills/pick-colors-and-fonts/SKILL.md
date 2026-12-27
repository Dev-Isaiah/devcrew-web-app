---
name: pick-colors-and-fonts
description: 'Set up a starter look. Say "pick colors", "what font should I use", "set up a theme". Use automatically when a new project has no design system or theme. Start this skill first when a request matches.'
---

# Pick colors and fonts

Project rules win: use an existing brand guide, design system or tokens, fill gaps only after asking, never replace brand colors on your own. First read `../ask-the-crew/references/plain-talk.md` and the project state. Best done once a couple of real screens exist. Styling one screen with existing tokens: `make-it-look-good`.

**No look and no wishes?** Use **Stronghold**, DevCrew's own look: white, slate gray, one yellow, square corners, 16 finished parts, light and dark. Follow `references/stronghold.md` and skip the steps below. Say: "I'm using Stronghold, DevCrew's own look, in yellow. Say 'blue' for the blue version, or give me three words for your own." Never put it over a brand, theme or component kit. They do have wishes: do the steps.

Copy the steps as a checklist and tick them off.

1. **Personality.** Ask for three words and apps their users like; don't copy a direct rival.

   | | Formal | Neutral | Playful |
   |---|---|---|---|
   | Font | Serif | Plain sans | Rounded sans |
   | Corners | Square | Small | Large |
   | Color | Deep blue, dark neutrals, gold | Blue | Pink, teal, bright |

   One corner style everywhere.
2. **Font.** System stack is safest, or one plain sans. For a web font, prefer 5 or more weights, normal widths and tall lowercase; its license must allow app use. One family, two weights: 400 or 500, and 600 or 700. Never lighter than 400.
3. **Color ranges,** in HSL, picked once, never generated in code.
   - Greys, 9 shades: 900 is the darkest text (not pure black), 100 an off-white background. Tint cool or warm.
   - Brand, 9 shades, one or two colors: 500 works as a button, 900 is text on tints, 100 a tinted background.
   - States, 5 to 9 each: red danger, yellow or amber warning, green success, optional blue info.
   - Pick 100, 500, 900, then 300 and 700, then the rest. Shades far from the middle need more saturation. You may turn the hue up to 20 to 30 degrees: toward yellow, cyan or magenta to brighten; red, green or blue to deepen. Trust your eyes. A 5-color generator palette isn't enough.
4. **Scales.**
   - Type in `rem`, never `em`: 12, 14, 16, 18, 20, 24, 30, 36, 48 px. Body 16 to 18. Line height about 1.5 for body, 1 to 1.25 for big headings, taller for wide text.
   - Space from 16 px, steps at least 25% apart: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
   - 2 or 3 corner sizes plus "full". About 5 shadows; bigger means closer.
   - Focus ring drawn with a shadow also needs `outline: 2px solid transparent`, for high-contrast mode.
5. **Dark version,** not an inverted copy: very dark greys behind, lighter greys for text, brand a step lighter and less saturated, raised things on lighter surfaces instead of shadows.
6. **Contrast,** every text and background pair, both themes (WCAG 2.2 AA): normal text 4.5 to 1; large text (24 px, or 19 px bold), icons, input borders and focus rings 3 to 1. White on brand often needs a darker shade; too loud, use dark brand text on a light tint. On colored backgrounds use a shade of that color, not grey. Never color as the only signal. Note which shades are safe for text and which are fill only.
7. **Save as tokens** in the project's format (CSS custom properties, Tailwind `@theme`, or JSON), with purpose names (`--color-text`, `--color-text-muted`, `--color-action`) pointing at the ranges. Show the palette and type sizes (a small HTML page is fine) before adopting. No new shades later "just this once".

**Leave behind:** the token file (light and dark) and a look sheet: date, approved by, three words, apps users like, font and license, weights, a table of ranges 100 to 900 (grey, brand, danger, warning, success), type sizes and line heights, spacing, corners, shadows, a contrast table (text token, background token, light ratio, dark ratio, passes), text-safe shades, fill-only shades. With Stronghold: its files, `docs/design/` and one line in `CLAUDE.md`.

**Theirs to decide:** personality, brand colors, font, paying for a license, a decoration-only color that fails contrast. Stronghold is only a start; they can swap it any time.

**Next:** `make-it-look-good`, then `build-a-component`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
