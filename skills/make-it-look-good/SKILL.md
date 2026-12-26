---
name: make-it-look-good
description: 'Clean up how a screen looks. Say "make this look better", "this looks off", "clean up the styling". Use automatically when building or styling UI, or before a demo, usability test or release.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: ui-designer
  level: basic
---

# Make it look good

> **In plain English:** Make each screen clear and trustworthy by applying a small set of fixed rules, not taste. Think of a fleet paint spec: every vehicle gets the same code-matched color and decal layout, so any one of them reads as "ours" at a glance.
>
> **Use it when:** a screen's flow is settled and it's time to style it, or it "looks off".
> **You get:** styling changes that use design tokens only, and a short report.
> **Usually takes:** 30 to 90 minutes per screen.
> **Phase:** Design, Build

**Project rules win.** If the project has a design system, brand guide, token file, component library or UI skill, it is the source of truth. Use its colors, type sizes, spacing and components, and never invent new ones. Where this skill and the project disagree, the project wins, except that accessibility minimums still apply. Flag any conflict instead of silently picking one. If no system exists, propose a small token set and ask before adopting it.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

**How to write:** before you write any words for a page, open `../ask-the-crew/references/sound-human.md` and `../ask-the-crew/references/web-page-copy.md`. Do the read-back pass before you hand it over.


## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Styling a new screen or component, or reviewing a pull request that changes UI.
- Before a demo, a usability test with a mid or high fidelity prototype (one that looks close to real), or a release.
- When something "looks off" and nobody can say why.

Skip it while the flow is still unproven: polish on a screen that the next usability test deletes is wasted. Sort out what screens exist with `plan-screens` first. No theme yet? Run `pick-colors-and-fonts` first. For a full accessibility audit, use `check-accessibility`; this skill covers the basics. For phone and computer sizes, `fit-every-screen`.

## Workflow

Copy this checklist into the response and tick it off:

```
UI polish progress:
- [ ] 1 Found the project's design system, brand rules or token file (or proposed one)
- [ ] 2 Hierarchy (in grayscale first): one most important thing per screen; one primary action
- [ ] 3 Spacing and alignment: values from the scale; groups separated by space; edges line up
- [ ] 4 Type: sizes and weights from the scale
- [ ] 5 Color and contrast: tokens only; contrast measured, not guessed
- [ ] 6 States, depth and images: every interactive element styled for each state; shadows from the scale; images and icons at their real size
- [ ] 7 Consistency: no raw values in components
- [ ] 8 Checked with references/ui-checklist.md; fix, re-check. If the words sound like stock copy, say so: good styling can't hide them
```

### 1. Find the rules

Search the project for a design system, brand doc, theme or token file (CSS variables, a Tailwind theme, a tokens JSON), and any UI skill. Read it before touching styles. Note the named colors, type sizes, spacing steps, radii (corner roundness) and shadows it allows. If none exists, use Stronghold, the ready-made look in `../pick-colors-and-fonts/references/default-look/`, or draft a minimal set (see step 7) and ask the user to approve it.

### 2. Hierarchy

Work in grayscale first (or imagine it). If the screen only reads clearly with color, the spacing, size and contrast aren't doing their job yet. Add color last.

- Decide the single most important thing on the screen, then the second. Everything else steps back.
- Often the fix is to quiet the competitors rather than make the main thing louder.
- **Too much on one page?** In this order: sections with titles, then tabs, then parts that fold open, then a side panel. Each step hides more, so stop at the first that works.
- Use two or three text colors: dark for main text, grey for secondary, lighter grey for the least important. Two weights are usually enough: normal (400 to 500) and bold (600 to 700). Never go below 400 for interface text; thin text is hard to read.
- How big a heading looks is a design choice, not tied to its HTML level. An `h1` can be small if it isn't the main thing on the screen.
- Heavy icons next to text: give them a softer color so they don't shout. Thin borders that disappear: make them a bit wider, not darker.
- Emphasize with weight and color before size. Make secondary text lighter or smaller, rather than making the main text huge.
- Make different levels clearly different. If two things differ in importance, change at least two properties (size and weight, or weight and color). A near-miss reads as a mistake, not a level.
- Save the most saturated (strongest) brand color for the main action, the key heading and selected states. Don't lend the action's look to things that do something else. Show a status with a badge or label, never a button-shaped block.
- Buttons by importance:
  - one solid primary action;
  - outlined or subtle secondary actions;
  - link-style tertiary actions.
- A destructive action (delete, cancel order) isn't automatically big and red unless it is the main job of the screen. Confirm it at the next step instead.
- Labels are a last resort. Often the value explains itself ("12 left in stock" beats "In stock: 12"). When a label is needed, make it the quiet part and the value the loud part.

### 3. Spacing and alignment

- Use one spacing scale. Start from 16 px and keep neighbouring steps at least about 25% apart, tight at the small end and wider at the large end (for example 4, 8, 12, 16, 24, 32, 48, 64, 96, 128). Include the body line height as a step (16 px text at 1.5 line height gives 24 px), so text and gaps share one rhythm. Never "whatever looks right" per component.
- Put more space between groups than within them, so related things read as a unit. Evenly spaced items read as one undivided list.
- Keep unrelated groups of actions apart: moving through a flow (Back, Next) sits away from acting on the item (Edit, Delete).
- Break long forms into labeled sections, or into steps on small screens, so errors and progress are easy to follow.
- Inside one component, use one text alignment.
- In a row of cards, line up tops and bottoms: same image size, actions pinned to the bottom edge, so uneven text in the middle doesn't matter.
- Separate with space, a subtly different background or a soft shadow before reaching for borders. Borders everywhere make dense screens feel noisy.
- Start with generous space and remove it, rather than squeezing things and adding space later.
- Don't stretch things to fill the screen. Give each element the width it needs (a `max-width` on forms and text), and work out the phone layout first at about 390 px wide. Then give computers their own layout that uses the extra room (`fit-every-screen`).
- Sidebars and panels can have fixed widths; let the main content flex. Grids are a tool, not a rule.
- Don't shrink everything by the same amount on small screens: large headings shrink much more than body text; button padding doesn't need to follow font size.
- A label sits closer to its own input than to the field above it.

### 4. Type

- Use a small, hand-picked type scale in `px` or `rem` (never `em`, which compounds when nested). A new size is how screens stop matching.
- Body text around 16 to 18 px. Set font sizes in `rem`, not `px`, so a reader's browser font setting still scales them.
- Keep lines about 45 to 75 characters long (a `max-width` of roughly `65ch` on text blocks; `ch` is the width of one character).
- Line height goes with line length and size: about 1.5 for small or narrow text, up to 2 for very wide text, close to 1 for big headlines.
- When text of different sizes sits on one line, line it up on the baseline (the bottom of the letters), not the center.
- Left-align text. Center only short blocks (two or three lines). Right-align numbers in tables so they line up.
- Links inside busy app screens can be marked with weight or a darker color instead of bright blue everywhere; in body text keep an underline or other non-color cue.
- Leave letter spacing at the font's default, except: tighten it slightly on big headlines, and widen it on ALL-CAPS text.
- Two typefaces only if they differ clearly. Otherwise use one family in two weights.
- Use a monospaced font (every letter the same width) only where the project says (identifiers, code), and be consistent about it.

### 5. Color and contrast

- Every color comes from the palette tokens: 8 to 10 greys, one or two brand colors, and state colors (red for danger, yellow for warning, green for success), each with a range of shades picked up front. Never make shades on the fly with `lighten()` or `darken()`. No palette yet: `pick-colors-and-fonts`.
- On colored backgrounds, don't use plain grey text or white with transparency. Pick a lighter or darker shade of the background's own hue.
- If white text on a colored button or badge fails contrast, flip it: dark colored text on a light tint of the same color.
- Grays with a slight tint of the primary hue make neutrals and brand read as one set.
- As a starting balance, neutrals cover most of the screen, a secondary color less, the accent least (the "60/30/10" rule of thumb).
- Text over a photo needs an overlay or a solid backing. Measure contrast against the lightest or busiest part of the image behind the text, not its average.
- Check the palette's text and background pairs for contrast before spreading them across screens. Fixing a failing brand color late is expensive.
- Never use color alone to show meaning (selected, error, required, status). Add text, an icon, an outline or a shape.
- Measure contrast, don't eyeball it. Minimums (WCAG level AA):

  | What | Minimum contrast |
  |---|---|
  | Normal text | 4.5 to 1 |
  | Large text | 3 to 1 |
  | Icons, input borders, focus rings, other meaningful graphics (against what's next to them) | 3 to 1 |

- If the project defines a color that fails as text, restrict it to fills and outlines, and use a darker token for text.

### 6. States, depth and images

Style every interactive element for: default, hover, focus, active (pressed), disabled, loading, error, and selected where it applies (full list: `../add-feedback/references/states-checklist.md`).
- Tap sizes: never under 24 x 24 CSS px, and about 44 x 44 for things people tap often. Leave space between neighbors, and keep frequent actions within thumb reach.

**Depth.** Light comes from above: raised things get a slightly lighter top edge and a small dark shadow below; pressed-in things the reverse. Use a small shadow scale (about 5 steps): small for buttons, medium for dropdowns, large for dialogs. A strong shadow means "closest to you". Shadows can show interaction too: lift a card while dragging, flatten a button when pressed. Overlapping layers also add depth without shadows.

**Images and icons.**
- Use real, good photos from the start; placeholders "to swap later" rarely get swapped.
- Text on a photo needs an overlay, a darker or tinted image, or a solid backing.
- Don't blow small icons up (put them inside a colored shape instead) or shrink big screenshots (show a cropped part or a simplified drawing).
- User-uploaded images go in fixed-size boxes, cropped to fill, so odd shapes don't break the layout.

**Finishing touches (optional, after the basics pass).**
- Treat empty states as a real screen: a picture or icon, one sentence, one action; hide tabs and filters that do nothing yet.
- Fewer borders: try a shadow, a different background or more space.
- Rethink plain controls where it helps: selectable cards instead of a long radio list, richer dropdowns and tables.
- Small upgrades: icons as list bullets, brand-colored checkboxes, a colored accent border on a card or alert.
- Also style empty and error states of containers (lists, tables, cards).
- Keyboard focus must always be visible, and never hidden behind sticky headers or footers. Restyle the focus ring to fit the brand; never remove it.

### 7. Consistency through design tokens

Tokens are like a parts catalog: you order part 12-345, not "the shiny bolt that looked about right", so every install matches.

- Tokens live in one place (for example CSS custom properties, or a Tailwind `@theme` block that generates the utility classes).
- Search the changed files for raw values: hex or `rgb(` colors, hard-coded `px` font sizes and spacing, and arbitrary utility values (such as `[13px]`). Replace each with the nearest token, or flag it if no token fits.
- If the project removes the framework's default palette, don't reintroduce it.
- Missing token? Ask before adding one. A new token is a design decision.

### 8. Check, fix, re-check

Run `references/ui-checklist.md` on the screen. Fix every failure, then run it again until it passes.
- Where possible, look at the real screen (a preview build or screenshot) rather than judging from code alone.
- Check it in every theme the project supports (for example light and dark).

## Output

- The code changes, using tokens only.
- A short report:
  - what changed and why (by checklist section),
  - any contrast ratios measured,
  - any raw values that had no matching token,
  - any conflicts between the project's rules and the accessibility minimums.

## Common mistakes

- **Picking colors by eye in each component.** You end up with twelve blues. Tokens only.
- **Size-only hierarchy.** Big fonts everywhere shout. Use weight and color first.
- **Gray text on colored backgrounds.** It looks washed out and often fails contrast.
- **Removing focus outlines because they look ugly.** Restyle them instead.
- **Borders around everything.** Try space or background first.
- **Filling empty space because someone asked.** Whitespace groups and focuses; explain what it does before shrinking it.
- **Font sizes in `px`.** Readers who raise their browser's font size get nothing. Use `rem`.
- **A status that looks like a button.** Users try to click it. Use a badge.
- **Polishing before the flow is proven.**
- **Color doing all the work.** Check the screen in grayscale; hierarchy should survive.
- **Stretching to fill the screen.** Wide forms and 150-character lines are hard to use; set a max width.
- **Overriding the project's design system with "best practice".** The project's rules win; flag, don't overwrite.

## Stays human

Claude applies the rules and flags problems; people decide:
- Any change to the brand or design system: new colors, new type sizes, new tokens.
- Sign-off on customer-facing screens.
- Conflicts between brand rules and accessibility, and how to resolve them.
- Trade-offs between looks, speed and effort.

## Next step

- Polish done in code → `check-accessibility`, then `check-frontend-code` for the code review, then `wrap-up`.
- The same part styled differently across screens → `build-a-component`.
- Want proof people can use it → `watch-users-try`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
