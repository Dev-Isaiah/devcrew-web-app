# Stronghold, the DevCrew design system

Stronghold is the DevCrew design system. Use it when a web app has no look of its own. If the app already has brand colors, a theme or a component kit, use that instead and leave this alone.

## The idea

**White, slate gray and one yellow.** The yellow is `#F2B33D`, the same as in the DevCrew icon. It means "you can act here" or "this is on", so it stays rare enough to notice. Teams that prefer blue can switch to the blue scheme.

**Drawn like a building plan.** The icon is a room with six doorways, so shapes are square, the steps are rooms joined by a wall, and a solid slate block shows where you are in the menu. Nothing is there only for decoration.

**Fewer parts, used the same way every time.** One font family, 16 parts. Need something that isn't here? Combine two parts before making a new one.

## Color

- Put `page` behind everything and `surface` on cards, tables and fields.
- Write in `text`. Use `text-muted` for details people can skip.
- Give a screen one `action` button. Everything else is plain or quiet.
- Use `danger`, `warning` and `success` only for what they mean, and always with words or an icon.
- A status is a badge with a pale fill and darker words in the same color. Never use the main color for a status.
- Yellow is hard to see on white, so in the light yellow scheme anything filled with `action` gets the dark `action-line` outline. Never use yellow for text or thin lines on a light background.
- Use the named tokens. The ranges (`yellow-400`, `slate-800`) are for charts and pictures.

Every text pair listed in the token notes is at least 4.5 to 1 in all four themes. Field borders and focus rings are at least 3 to 1.

To give an app its own color, change the nine tokens that differ between yellow and blue (`selected`, `chosen`, `action`, `action-hover`, `action-press`, `action-line`, `on-action`, `link`, `focus`), then check the contrast again.

## Type

Archivo for text, in 400 and 600. Archivo Condensed for titles and controls, in 700 and 800. Both are free to use, also in products you sell (SIL Open Font License).

- Titles, buttons, tabs, menu items, steps and table headers are narrow capitals. The CSS does that: write the words in normal sentence case, so screen readers and copied text stay right.
- Names, prices and anything a customer typed stay in normal letters.
- Screen titles use `text-title`, sections `text-heading`, cards `text-subheading`.
- Text and fields use `text-body`. Never go below `text-small`.
- Make something stand out with weight first, then color, then size.
- Keep lines under `measure`. Line numbers up with `font-variant-numeric: tabular-nums`.

## Space, corners and depth

- Things that belong together sit `space-2` apart. Fields sit `space-4` apart, cards `space-6`, sections `space-8`.
- Corners are square on all four sides: buttons, input fields, cards, tables and labels. Only radio buttons and the loading ring are round.
- No patterns or pictures behind the side bar or the content.
- Things that sit on the page get a border. Only things that float over it, such as menus and dialogs, get a shadow.

## Focus and motion

- Keyboard focus is a 2px gap and a solid 2px `focus` ring. Never remove it.
- Colors fade in 120ms. Nothing else moves unless it is loading, and motion stops when someone has asked their device for less.

## Words

- Buttons start with a verb: "Save booking".
- Errors say what happened and what to do next.
- Write in sentence case, also where the look shows capitals. No exclamation marks.

## Icons

Use [Lucide](https://lucide.dev), a free set (ISC license), at 20px with a 2px line. Put a word next to an icon unless the icon is as common as a plus or a gear. No emoji as icons.

## Yellow or blue, light or dark

Set `data-theme` on the `<html>` tag. All four use the same token names, so nothing else changes.

| | Light | Dark |
| --- | --- | --- |
| Yellow (the default) | `light` | `dark` |
| Blue | `blue` | `blue-dark` |

Pick one color for an app and stay with it. Offer light and dark to the people using it. Blue changes the main button, links, chosen options and switched-on controls. The slate blocks, grays and status colors stay, and so does the yellow icon.

## How to build with it

Load `tokens.css`, then `components.css`. The parts are plain CSS classes on normal HTML, so they work in any web framework. Only Tabs and Menu need the small script in `components.js`. The HTML to copy is in `parts.md`.
