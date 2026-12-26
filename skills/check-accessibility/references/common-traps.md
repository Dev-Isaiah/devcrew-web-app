# Common accessibility traps

Scanners miss most of these. Look for them by hand.

## Page
- The title doesn't change. It should say the page first, then the site, and the state: "Step 3 of 4", "2 errors", "14 results". Also when the page changes without a full load.
- More than one `h1`, or skipped heading levels chosen for their size.
- A picture above its heading in the code. Put the heading first and move it with styling.
- Zoom switched off in the viewport tag. Never.

## Links and buttons
- Goes somewhere = link. Does something = button. Never a clickable `div`.
- A new tab nobody asked for. Only when they would lose a half-filled form, and then say so in words.
- A greyed-out button with no reason. Let people press it, then explain what's missing.
- Changing the label **and** the state of a toggle. Change one.
- Fifty links called "Details". Add the row's name.
- A whole card wrapped in one link. Use one real link and stretch it over the card.

## Hidden things
| Way of hiding | Hidden from |
|---|---|
| `hidden` or `display: none` | Everyone |
| A "visually hidden" class | Eyes only |
| `aria-hidden="true"` | Screen readers only. **Never** on something you can Tab to |
| `opacity: 0` alone | Nobody's keyboard: leaves invisible stops |

Hidden labels are where old and wrong-language text survives. Read them all once.

## Focus
- Leave it alone, except for three moments: a dialog opens (go to its heading, then back to the button that opened it), a form fails, or the page changes without a load.
- Use the browser's own `<dialog>`. It handles most of this.
- `tabindex` is only ever `0` or `-1`.
- Test the skip link. Many on the web don't work.
- A box that scrolls must be reachable by keyboard and have a name.

## Menus
- If it fits, show it. If not, write "Menu" next to the icon. Esc closes it.
- Sub-menus open on click. Mark the current page with `aria-current`, not only a color.
- Don't use the ARIA `menu` role for a website's navigation. That's for app-style menus.

## People to picture while testing
Can't see the screen · sees it zoomed to 400% · can't tell red from green · uses only a keyboard · speaks to the computer · can't hear the video · gets sick from movement · is tired, stressed or reading a second language · has one hand free.

## When to check
On each ticket (keyboard and scan), on each finished feature (whole task), before a release (screen reader), and with real disabled users when the app is for them.
