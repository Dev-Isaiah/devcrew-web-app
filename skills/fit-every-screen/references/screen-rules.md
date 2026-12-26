# Screen rules (read only the section you need)

Browser support changes, so check MDN for anything you're unsure of.

## Layout

- Start with one column, then add columns when there is room.
- Let things wrap and stretch (CSS grid and flexbox) before adding a breakpoint. Use a container query when a part must fit the box it sits in, not the whole window.
- Every page needs `<meta name="viewport" content="width=device-width, initial-scale=1">`. Never add `user-scalable=no` or `maximum-scale=1`.
- Images: `max-width: 100%`, with width and height set so the page doesn't jump.
- Wide tables on phones: turn each row into a card, or let the table scroll inside its own box with the first column fixed.

## Main menu

| Size | Good default |
|---|---|
| Phone | 3 to 5 main sections in view (top or bottom bar). More than that: a menu button with the word "Menu" |
| Tablet | Top bar, or a narrow sidebar |
| Computer | Top bar or sidebar, always visible, current section marked |

Same sections and same names at every size.

## Touch and mouse

- Some laptops have touch screens and some tablets have a mouse. Don't guess from the width. Use `@media (hover: hover) and (pointer: fine)` for hover extras, and keep a tap way for everyone.
- Leave space between tap targets.
- Put frequent phone actions low on the screen, within thumb reach.

## Phone typing

- Right field type: `type="email"`, `type="tel"`, `inputmode="numeric"`, plus `autocomplete` (`build-a-form`).
- Field text at least 16 px. Below that, Safari on iPhone zooms the page when someone taps the field.
- Check each form with the keyboard open on a real phone.

## Phone edges and height

- Bars fixed to the bottom: `padding-bottom: calc(1rem + env(safe-area-inset-bottom))`. This needs `viewport-fit=cover` in the viewport tag to do anything.
- Full-height screens: `min-height: 100dvh`, with `100vh` on the line before it for old browsers. `dvh` follows the space that is really visible as the browser's bars come and go.

## Computers

- Give the page a `max-width`, but use the room inside it.
- Standard keys work: Tab, Enter, Esc, arrow keys in menus and lists.
- Links are real links, so people can open them in a new tab. Work tools must survive two tabs open on the same record.
- Printing matters for invoices, tickets and schedules: add a print style that hides menus.

## Add to home screen

- A manifest with `name`, `icons` (192 and 512 px), `start_url`, `display: "standalone"` and `id`, linked from every page, served over HTTPS.
- **iPhone and iPad:** from the browser's Share menu, "Add to Home Screen". Show a short how-to, because people don't find it.
- **Android and computers, Chrome and Edge:** the browser offers to install it. On a Mac, Safari has File > Add to Dock. Firefox on computers doesn't install sites this way.
- In its own window there is no browser Back button, so every screen needs its own way back.
