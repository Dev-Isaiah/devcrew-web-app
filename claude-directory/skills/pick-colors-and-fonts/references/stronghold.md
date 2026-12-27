# Stronghold, the DevCrew look

## Put it in a project
1. Copy the `css` block of `stronghold-css.md` into `stronghold.css` in the project's styles folder, and load it once for the whole app. Copy it exactly with a small script; don't retype it. Take the `js` block (`stronghold.js`) only for Tabs or Menu.
2. Put the font files for Archivo and Archivo Condensed (weights under Rules) in a `fonts/` folder next to `stronghold.css`, with `OFL.txt`; only if you can't, use the framework's font loader or Google Fonts. Both are free to use in products you sell (SIL Open Font License). Loader makes its own family names? Set `--font-sans` and `--font-heading` to them.
3. On `<html>`: `data-theme="light"` (yellow, the default), `dark`, `blue` or `blue-dark`. If the app offers light and dark, save the choice and set it before the page draws, so it doesn't flash. One color per app.
4. Save the rules and parts below as `docs/design/stronghold.md`, and after a yes add to `CLAUDE.md`: "Look: Stronghold (yellow). Rules and parts in `docs/design/stronghold.md`."
5. Build the first real screen with the parts; look at it at phone and computer size.

**Tailwind 4:** import `stronghold.css` with `layer(components)` after Tailwind, and add `@theme inline` names pointing at the tokens (`--color-page: var(--page)`, the same for surface, line, text, muted (`--text-muted`), action, on-action, danger). `inline` keeps themes working.
**Component kit (shadcn/ui, Material UI):** keep its parts. Give it these colors, fonts and square corners through its theme, copy only the tokens and font rules from the CSS, and leave out the `dc-` part styles.

## Rules
- `page` behind everything, `surface` on cards, tables and fields. Write in `text`; `text-muted` for skippable details.
- One `action` button per screen; the rest plain or quiet. Never use yellow for text or thin lines on light backgrounds, or the main color for a status. In the light yellow theme, anything filled with `action` gets the dark `action-line` outline.
- `danger`, `warning`, `success` only for their meaning, always with words or an icon. Use named tokens; ranges like `slate-800` are for charts and pictures.
- An app's own color: change `selected`, `chosen`, `action`, `action-hover`, `action-press`, `action-line`, `on-action`, `link`, `focus`, then check contrast again.
- Titles, buttons, tabs, menu items, steps and table headers show as narrow capitals through CSS; write them in sentence case. Names, prices and customer text stay normal.
- Archivo for text, in 400 and 600; Archivo Condensed for titles and controls, in 700 and 800. `text-title` for screens, `text-heading` for sections, `text-subheading` for cards, `text-body` for text and fields, nothing below `text-small`. Stand out by weight, then color, then size. Lines under `measure`; numbers in `tabular-nums`.
- Gaps: related things `space-2`, fields `space-4`, cards `space-6`, sections `space-8`. Square corners; only radios and the loading ring are round. Borders on the page, shadows only on things that float. No patterns or pictures behind content.
- Never remove the focus ring. Colors fade in 120ms; nothing else moves unless loading; respect reduced motion.
- Buttons start with a verb. Errors say what happened and what to do. No exclamation marks, no emoji as icons. Lucide icons at 20px, 2px line, with a word beside them unless as common as a plus.
- Missing a part? Combine two before making a new one.

## Parts
```html
<button class="dc-button dc-button--primary">Save booking</button> <!-- also plain, --quiet, --danger -->

<div class="dc-field">
  <label class="dc-label" for="phone">Phone number</label>
  <input class="dc-input" id="phone" type="tel" autocomplete="tel" aria-describedby="phone-help">
  <p class="dc-help" id="phone-help">Used only for reminders.</p>
</div>
<span class="dc-select"><select class="dc-input" id="groomer">…</select></span>

<label class="dc-choice"><input type="checkbox"><span>Text me the day before</span></label>
<fieldset><legend class="dc-label">Service</legend>
  <label class="dc-choice dc-choice--card"><input type="radio" name="service"><span>Full groom</span></label></fieldset>
<label class="dc-choice"><input type="checkbox" role="switch" checked><span>Take online bookings</span></label>

<section class="dc-card"><h3 class="dc-card__title">Biscuit</h3><p class="dc-muted">Golden retriever</p></section>

<div class="dc-table-wrap" role="region" aria-label="Bookings" tabindex="0"><table class="dc-table">
  <thead><tr><th scope="col">Dog</th><th scope="col" class="dc-number">Price</th></tr></thead>
  <tbody><tr><th scope="row">Biscuit</th><td class="dc-number">$75</td></tr></tbody></table></div>

<span class="dc-badge dc-badge--success">Checked in</span> <!-- plain, --success, --warning, --danger -->
<div class="dc-message dc-message--success" role="status"><svg class="dc-icon">…</svg>
  <div><p class="dc-message__title">Biscuit is booked for Friday at 9:00</p></div></div>
<div class="dc-empty"><span class="dc-empty__node"><svg class="dc-icon">…</svg></span>
  <h3 class="dc-card__title">No bookings yet</h3><p>…</p><button class="dc-button dc-button--primary">New booking</button></div>

<div class="dc-app"><nav class="dc-nav" aria-label="Main"><div class="dc-nav__brand">App name</div>
  <a class="dc-nav__item" href="/bookings" aria-current="page"><svg class="dc-icon">…</svg>Bookings</a></nav>
  <main class="dc-main">…</main></div>
<div class="dc-tabs" role="tablist" aria-label="Bookings">
  <button class="dc-tab" role="tab" aria-selected="true" aria-controls="today">Today</button>
  <button class="dc-tab" role="tab" aria-selected="false" aria-controls="past" tabindex="-1">Past</button></div>
<div role="tabpanel" id="today">…</div>
<ol class="dc-steps"><li class="dc-step dc-step--done"><svg class="dc-icon dc-step__check">…</svg><span>Service</span></li>
  <li class="dc-step" aria-current="step"><span>Time</span></li></ol>
<details class="dc-menu"><summary class="dc-button">Booking</summary><div class="dc-menu__list">
  <button class="dc-menu__item">Change time</button><button class="dc-menu__item dc-menu__item--danger">Cancel booking</button></div></details>
<dialog class="dc-dialog" aria-labelledby="t"><h2 class="dc-dialog__title" id="t">Cancel Olive's booking?</h2><p>…</p>
  <div class="dc-dialog__actions"><button class="dc-button">Keep booking</button><button class="dc-button dc-button--danger">Cancel booking</button></div></dialog>
```
- **Button:** busy means `aria-busy="true"`, "Saving…" and no more clicks. Danger only in the confirming dialog. Icon only needs `aria-label`. Goes to a page: a link with the same classes.
- **Field:** label always visible, placeholder isn't one. Right `type` and `autocomplete`. Error: `aria-invalid="true"` and a `dc-error` line saying how to fix it. Mark optional ones "(optional)". Long answers: `<textarea class="dc-input">`.
- **Choosing:** five or fewer, Radio; more, Select. Switch acts at once; if they must press Save, Checkbox.
- **Card:** flat, never inside another; a form or list needs none. **Badge:** one or two words, never clickable, mostly plain.
- **Table:** on phones, more than three columns becomes a list. Empty: show the empty state and hide filters, tabs and headers.
- **Message:** icon and words; `role="alert"` only for errors that need attention now.
- **Nav:** 3 to 5 items with words, side bar on computers, bottom bar on phones, the app's own name, never the DevCrew logo. **Tabs:** 2 to 5; own web addresses, use links with `aria-current="page"`. **Steps:** 3 to 5. **Menu:** two actions or fewer, use buttons.
- **Dialog:** open with `showModal()`. The title asks, each button says what it does, never "Yes" or "OK". Long forms get a page.
