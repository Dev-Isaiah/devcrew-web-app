---
name: pick-colors-and-fonts
description: 'Set up a starter look. Say "pick colors", "what font should I use", "set up a theme". Use automatically when a new project has no design system or theme.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: ui-designer
  level: intermediate
---

# Pick colors and fonts

> **In plain English:** Choose the paint colors, the lettering and the measuring tape once, up front, so every screen uses the same short list. Like a paint store fan deck: you pick from the deck instead of mixing a new color every time.
>
> **Use it when:** a project has no theme, or every component invents its own colors and sizes.
> **You get:** one token file (colors, fonts, sizes, spacing, corners, shadows), light and dark, contrast checked.
> **Usually takes:** 45 to 90 minutes.
> **Phase:** Design

**Project rules win.** If a brand guide, design system or token file exists, use it and only fill gaps, after asking. Never replace a brand's colors on your own.

**Project state:** Read the project state first, if the project has one (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**No look and no wishes?** Use **Stronghold**, the look that comes with DevCrew: white, slate gray and one yellow, square corners, 16 finished parts, light and dark. It saves this whole workflow. Follow `references/default-look/add-to-project.md` and copy the files as they are. Say it in one line: "I'm using Stronghold, DevCrew's own look, in yellow. Say 'blue' for the blue version, or give me three words for your own." Never put it over a brand, a theme or a component kit that's already there. They do have wishes? Do the workflow below.


## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## When to use

- New project, no theme yet. Best done once a couple of real screens exist, so you pick for real content.
- An older project where colors and font sizes are all over the place.

For styling one screen with tokens that already exist, use `make-it-look-good`. For one reusable part, use `build-a-component` after this.

## Workflow

```
Look setup progress:
- [ ] 1 Personality in three words, with the user
- [ ] 2 Font chosen
- [ ] 3 Color ranges built (greys, brand, states)
- [ ] 4 Type scale, spacing scale, corners, shadows
- [ ] 5 Dark version
- [ ] 6 Contrast checked for every text and background pair
- [ ] 7 Saved as tokens in the project's format, shown to the user
```

### 1. Personality

Ask for three words (for example "calm, trustworthy, simple" or "bold, playful, fast"). Look at apps the target users already like; don't copy a direct rival. The personality decides the next choices:

| Choice | Feels formal or serious | Feels neutral | Feels playful |
|---|---|---|---|
| Font | Serif | Plain sans-serif | Rounded sans-serif |
| Corners | Square | Small rounding | Large rounding |
| Color | Deep blue, dark neutrals, gold | Blue | Pink, teal, bright accents |

Pick one corner style and use it everywhere. Mixing square and round looks like a mistake.

### 2. Font

- Safest: the system font stack (looks native on every device, loads instantly), or one plain sans-serif.
- If choosing a web font: prefer families with 5 or more weights, normal letter widths and tall lowercase letters for interface text. Popular fonts in reputable directories are usually well made.
- One family in two weights is plenty: normal (400 or 500) and bold (600 or 700). Nothing lighter than 400 for interface text.
- Check the license allows use in the app.

### 3. Color ranges

Build in HSL (hue, saturation, lightness), which matches how people see color. Pick shades once; never generate them on the fly in code.

| Range | Shades | Start from |
|---|---|---|
| Greys | 9 (100 to 900) | 900 = darkest text (very dark grey, not pure black). 100 = off-white background. Tint slightly blue for cool, yellow for warm. |
| Brand (1, maybe 2) | 9 | 500 = a color that works as a button. 900 = text on tinted backgrounds. 100 = tinted background. |
| States | 5 to 9 each | Red (danger), yellow or amber (warning), green (success). Optional blue (info). |

Fill each range from the ends inward: pick 100, 500 and 900, then 300 and 700 halfway between, then the rest. Shades far from the middle need more saturation or they look washed out. To lighten or darken without going grey, you can also nudge the hue a little (no more than 20 to 30 degrees) toward yellow, cyan or magenta to brighten, or toward red, green or blue to deepen. Trust your eyes over the numbers.

### 4. Scales

- **Type scale:** a short hand-picked list in `rem` (for example 12, 14, 16, 18, 20, 24, 30, 36, 48 px expressed in rem). Body text 16 to 18 px. Never `em` for sizes (nesting breaks the scale).
- **Line height:** about 1.5 for body text, tighter (1 to 1.25) for big headings, a bit taller for wide text blocks.
- **Spacing and sizing scale:** start at 16 px and build steps that are never closer than about 25% apart, tight at the small end, wide at the big end (for example 4, 8, 12, 16, 24, 32, 48, 64, 96, 128).
- **Corners:** 2 or 3 sizes in the chosen style, plus "full" for pills and avatars.
- **Shadows:** about 5, from small (buttons) to large (dialogs). Bigger shadow = closer to the user.
- **Focus ring:** if you draw it with a shadow, also set `outline: 2px solid transparent`. Some people switch on high-contrast colors, which removes shadows but shows outlines.

### 5. Dark version

Not an inverted copy. Use very dark greys for backgrounds, lighter text greys, brand colors a step lighter and a little less saturated, and shadows replaced by slightly lighter surfaces for raised things. Re-check contrast; it changes.

### 6. Contrast

Measure every text and background pair you defined, in both themes (WCAG 2.2 AA):

| What | Minimum |
|---|---|
| Normal text | 4.5 to 1 |
| Large text (about 24 px, or 19 px bold) | 3 to 1 |
| Icons, input borders, focus rings | 3 to 1 |

White text on a brand color often needs a darker brand shade than expected. If that makes the screen too loud, flip it: dark brand-colored text on a light brand tint. Write down which shades are allowed for text and which only for fills.

### 7. Save as tokens

Write tokens in the project's format (CSS custom properties, a Tailwind `@theme` block, or a tokens JSON). Use names by purpose where helpful (`--color-text`, `--color-text-muted`, `--color-action`) pointing at the ranges (`--grey-900`, `--brand-500`). Show the palette and type scale to the user (a small HTML swatch page is fine) before adopting.

## Output

- The token file, light and dark.
- Or, with Stronghold: its files in the project, `docs/design/` filled in, and one line in `CLAUDE.md`.
- `references/look-sheet-template.md` filled in: personality, font, ranges, scales, the contrast table, and which shades are text-safe.

## Common mistakes

- **A 5-color palette from a generator.** Real apps need 8 to 10 greys and full ranges of every color.
- **Pure black text and pure white everything.** Harsh. Use the darkest grey.
- **Grey text on colored backgrounds.** Use a lighter or darker shade of that background's own color.
- **Color as the only signal.** Errors and status also need text or an icon.
- **Light font weights for body text.** Hard to read on most screens.
- **Inventing a new shade later "just this once".** Then there is no system.

## Stays human

- The personality, the brand colors and the font: these are brand decisions. Stronghold is only a start, and they can swap it any time.
- Paying for a font license.
- Accepting any color that fails contrast for decoration only.

## Next step

- Apply it to screens → `make-it-look-good`. Turn it into reusable parts → `build-a-component`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
