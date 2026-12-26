# UI polish checklist

*This is the pass/fail checklist for step 8 of the `make-it-look-good` skill. Run it on each changed screen or component after styling. A token is a named value (like `--color-primary`) used instead of a raw number. WCAG AA is the common accessibility standard that sets the minimums; "SC" numbers below are its individual rules (success criteria).*

## Contents
- 0. Project rules
- 1. Hierarchy
- 2. Spacing and layout
- 3. Type
- 4. Color and contrast
- 5. States
- 6. Tokens and consistency
- 7. Accessibility basics (WCAG level AA)
- 8. Real-screen check
- Report template

*Run on each changed screen or component. Mark each line pass, fail or n/a. Fix every fail, then run the whole list again.*

## 0. Project rules
- [ ] The project's design system, brand guide or token file was found and read (or its absence noted and a token set proposed).
- [ ] Nothing here overrides a project rule, except accessibility minimums, and any such conflict is flagged in the report.

## 1. Hierarchy
- [ ] The most important element on the screen is obvious at a glance, even in grayscale.
- [ ] Emphasis comes from weight and color first, size second.
- [ ] Secondary and supporting text is visibly quieter.
- [ ] At most one solid primary button per screen or section.
- [ ] Secondary actions are outlined or subtle; tertiary actions look like links.
- [ ] Destructive actions are not styled as primary unless deleting is the screen's main job.
- [ ] Different levels differ in at least two properties (size and weight, or weight and color), not by a hair.
- [ ] The action color appears only on actions and selected states; statuses are badges or labels, not button-shaped.

## 2. Spacing and layout
- [ ] Every margin, padding and gap uses a value from the spacing scale.
- [ ] More space between groups than within a group.
- [ ] Separation uses space or background before borders.
- [ ] Alignment is consistent (shared left edges, numbers right-aligned in tables).
- [ ] One text alignment inside each component.
- [ ] Cards in a row share top and bottom lines (same image size, actions pinned to the bottom).
- [ ] Unrelated action groups are separated (flow navigation apart from item actions).
- [ ] Long forms are split into labeled sections or steps.
- [ ] The layout works on a narrow screen without sideways scrolling.
- [ ] Tap targets are at least 24 x 24 CSS px (about 44 for frequent ones), are spaced apart, and frequent actions are within thumb reach.
- [ ] Content has a sensible max width; nothing is stretched just to fill the screen.
- [ ] Labels sit closer to their own input than to the one above.

## 3. Type
- [ ] Every font size and weight comes from the type scale.
- [ ] No more than two or three weights in use, none under 400 for interface text.
- [ ] Body text is about 16 to 18 px, and font sizes are set in `rem`, not `px`.
- [ ] Text blocks are limited to about 45 to 75 characters per line (for example `max-width: 65ch`, where `ch` is one character's width).
- [ ] Line height fits the text: about 1.5 for small or narrow text, more for wide text, close to 1 for big headlines.
- [ ] Mixed text sizes on one line align on the baseline; long text is left-aligned.
- [ ] Letter spacing is the font's default, slightly tighter on big headlines, wider on all-caps.
- [ ] If two typefaces are used, they are clearly different; otherwise one family in two weights.
- [ ] Fonts are used for the roles the project assigns (for example monospace only for identifiers or code).

## 4. Color and contrast
- [ ] Every color is a palette token.
- [ ] No plain grey text, or white with transparency, on colored backgrounds.
- [ ] Shades come from the palette, not `lighten()` / `darken()` on the fly.
- [ ] Normal text contrast is at least 4.5 to 1 against its background (measured).
- [ ] Large text contrast is at least 3 to 1 (large means about 18 pt regular, or 14 pt bold).
- [ ] Icons, input borders, focus rings and meaningful graphics are at least 3 to 1 against adjacent colors.
- [ ] No meaning is carried by color alone (selected, error, status, required, links in body text).
- [ ] Text over images has an overlay or solid backing, and contrast was measured against the lightest or busiest area behind it.
- [ ] Checked in every theme the project supports (for example light and dark).

## 5. States
- [ ] Interactive elements are styled for default, hover, focus, active, disabled and loading.
- [ ] Error and selected states are styled and use text or shape as well as color.
- [ ] Lists, tables and cards have designed empty and error states.
- [ ] Disabled controls still have readable text, and say why they are disabled where that isn't obvious.

- [ ] Shadows come from the shadow scale; stronger shadow means closer.
- [ ] Icons are shown at the size they were drawn for; screenshots aren't shrunk to unreadable; user images sit in fixed, cropped boxes.

## 6. Tokens and consistency
- [ ] No raw hex, `rgb(` or `hsl(` colors in components.
- [ ] No hard-coded pixel font sizes or spacing in components.
- [ ] No arbitrary utility values (one-off sizes written inside a utility class, for example `[13px]`, `[#123456]`) unless the project allows them.
- [ ] Reused patterns use the shared component, not a copy with small differences.
- [ ] No new token was added without approval.

## 7. Accessibility basics (WCAG level AA)
- [ ] Use of color (SC 1.4.1): color is never the only signal.
- [ ] Contrast minimum (SC 1.4.3) and non-text contrast (SC 1.4.11): see section 4.
- [ ] Resize text (SC 1.4.4): usable at 200% zoom.
- [ ] Text spacing (SC 1.4.12): nothing is cut off or overlaps when a reader sets line height to 1.5, paragraph spacing to 2 times the font size, letter spacing to 0.12 and word spacing to 0.16 times the font size.
- [ ] Keyboard (SC 2.1.1): everything works with a keyboard alone.
- [ ] Focus visible (SC 2.4.7): every focusable element shows a visible focus indicator.
- [ ] Focus not obscured (SC 2.4.11): the focused element isn't completely hidden by sticky headers, footers or overlays.
- [ ] Target size minimum (SC 2.5.8): pointer targets are at least 24 by 24 CSS pixels, or spaced so a 24 px circle centered on each doesn't overlap another target or its circle (inline text links are exempt).

## 8. Real-screen check
- [ ] Looked at the rendered screen (preview build or screenshot), not just the code.
- [ ] Squint test (blur your eyes so details disappear): the primary element and primary action still stand out.
- [ ] Tab through the screen once: focus order is logical and always visible.

## Report template

```
UI polish report: <screen or component>
Project rules used: <file(s)>
Changed: <by section, one line each>
Contrast measured: <pair, ratio, pass/fail>
Raw values with no matching token: <list or none>
Conflicts (project rule vs accessibility): <list or none>
Open decisions for a person: <list or none>
```

---
*See also: W3C "Understanding SC 1.4.12 Text Spacing"; W3C "How to Meet WCAG 2.2 (Quick Reference)" and "Understanding SC 2.5.8 Target Size (Minimum)"; U.S. Web Design System design tokens and spacing units; Tailwind CSS theme variables docs.*
