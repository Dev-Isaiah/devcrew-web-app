# Parts

Copy the HTML for the part you need. Read `design-rules.md` first.

## Button

Starts an action. Use one `dc-button--primary` per screen, for the thing the screen is for.

```html
<button class="dc-button dc-button--primary">Save booking</button>
<button class="dc-button">Cancel</button>
```

- **Kinds:** primary (the main action), plain (everything else), quiet (skip, dismiss), danger (deletes something for good).
- **Words:** start with a verb and say what happens: "Save booking", not "Submit".
- **While it works:** add `aria-busy="true"`, change the words to "Saving…" and ignore more clicks.
- **Danger** belongs in the dialog that confirms the delete. Before that, use a plain button.
- An icon on its own needs an `aria-label`. If it goes to another page, use a link with the same classes.

## TextField

Lets people type something in. The label is always visible above the box.

```html
<div class="dc-field">
  <label class="dc-label" for="phone">Phone number</label>
  <input class="dc-input" id="phone" type="tel" autocomplete="tel" aria-describedby="phone-help">
  <p class="dc-help" id="phone-help">Used only for reminders.</p>
</div>
```

- **Error:** add `aria-invalid="true"` and swap the help text for a `dc-error` line that says how to fix it. Never show red alone.
- **Optional fields** say "(optional)". Required fields need no star.
- Use the right `type` and `autocomplete`, so phones show the right keyboard and browsers can fill it in.
- Use `<textarea class="dc-input">` for longer answers. Placeholder text is not a label.

## Select

Picks one from a long list. With five choices or fewer, use Radio so people can see them all.

```html
<div class="dc-field">
  <label class="dc-label" for="groomer">Groomer</label>
  <span class="dc-select"><select class="dc-input" id="groomer">…</select></span>
</div>
```

It is the browser's own list, so it works with keyboards, screen readers and phones. Keep it that way.

## Checkbox

Turns something on when the form is saved, or picks several from a list.

```html
<label class="dc-choice"><input type="checkbox" name="reminder"><span>Text me the day before</span></label>
```

The whole line is clickable. For a setting that changes right away, use Switch. For a list, wrap the choices in a `<fieldset>` with a `<legend class="dc-label">`.

## Radio

Picks one from a few choices that people should see side by side.

```html
<fieldset>
  <legend class="dc-label">Service</legend>
  <label class="dc-choice dc-choice--card"><input type="radio" name="service"><span>Full groom</span></label>
</fieldset>
```

Add `dc-choice--card` when each choice has a price or a detail. Leave it off for short plain choices. With more than five, use Select.

## Switch

Turns a setting on or off right away, with no Save button.

```html
<label class="dc-choice"><input type="checkbox" role="switch" checked><span>Take online bookings</span></label>
```

If people have to press Save afterwards, use Checkbox. The label names the setting and stays the same whether it is on or off.

## Card

Holds one thing, such as a dog, an order or a number. It sits flat on the page, with a border and no shadow.

```html
<section class="dc-card">
  <h3 class="dc-card__title">Biscuit</h3>
  <p class="dc-muted">Golden retriever, 4 years</p>
</section>
```

Don't put a card inside a card. If a screen is one long form or one list, it doesn't need cards at all: use headings and space.

## Table

Compares many things of the same kind. Numbers line up on the right.

```html
<div class="dc-table-wrap" role="region" aria-label="Bookings" tabindex="0">
  <table class="dc-table">
    <thead><tr><th scope="col">Dog</th><th scope="col" class="dc-number">Price</th></tr></thead>
    <tbody><tr><th scope="row">Biscuit</th><td class="dc-number">$75</td></tr></tbody>
  </table>
</div>
```

- The first name in each row is a `<th scope="row">`.
- On a phone, show the same rows as a list (see the phone example) once there are more than three columns.
- `tabindex="0"` lets keyboard users scroll a wide table.
- Nothing to show yet? Replace the whole table with EmptyState.

## Badge

Shows a status in one or two words. The words carry the meaning, and the color only helps.

```html
<span class="dc-badge dc-badge--success">Checked in</span>
```

Four kinds: plain, success, warning, danger. A badge is never clickable. Most rows should be plain, so the ones that need attention stand out.

## Message

Tells people what happened or what to do, right where it matters.

```html
<div class="dc-message dc-message--success" role="status">
  <svg class="dc-icon">…</svg>
  <div><p class="dc-message__title">Biscuit is booked for Friday at 9:00</p></div>
</div>
```

- Always an icon and words, never color alone.
- Use `role="status"` for good news and `role="alert"` for errors that need attention now.
- An error says what went wrong, what is safe, and what to do next.

## EmptyState

Fills the space where a list will go, and helps people add the first thing.

```html
<div class="dc-empty">
  <span class="dc-empty__node"><svg class="dc-icon">…</svg></span>
  <h3 class="dc-card__title">No bookings yet</h3>
  <p>When someone books online, you'll see them here.</p>
  <button class="dc-button dc-button--primary">New booking</button>
</div>
```

Hide filters, tabs and table headers until there is something to show.

## Nav

Moves people between the main parts of the app. It's a side bar on computers and a bar along the bottom on phones.

```html
<div class="dc-app">
  <nav class="dc-nav" aria-label="Main">
    <div class="dc-nav__brand">Muddy Paws</div>
    <a class="dc-nav__item" href="/bookings" aria-current="page"><svg class="dc-icon">…</svg>Bookings</a>
  </nav>
  <main class="dc-main">…</main>
</div>
```

Use three to five items, each with a word. The brand line holds the app's own name or logo, never the DevCrew logo. Keep the side bar plain, with no pattern or picture behind it.

## Tabs

Switches between views of the same thing without leaving the screen.

```html
<div class="dc-tabs" role="tablist" aria-label="Bookings">
  <button class="dc-tab" role="tab" aria-selected="true" aria-controls="today">Today</button>
  <button class="dc-tab" role="tab" aria-selected="false" aria-controls="past" tabindex="-1">Past</button>
</div>
<div role="tabpanel" id="today">…</div>
```

`components.js` makes clicks and the left and right arrow keys work. Use two to five short names. If each tab has its own web address, use links with `aria-current="page"` instead.

## Steps

Shows how far along a form with several pages is. Square rooms joined by a wall, like the building plan in the DevCrew icon.

```html
<ol class="dc-steps">
  <li class="dc-step dc-step--done"><svg class="dc-icon dc-step__check">…</svg><span>Service</span></li>
  <li class="dc-step" aria-current="step"><span>Time</span></li>
  <li class="dc-step"><span>Your details</span></li>
</ol>
```

Three to five steps, one or two words each. A form that fits on one page doesn't need it.

## Menu

Tucks away the actions people need less often.

```html
<details class="dc-menu">
  <summary class="dc-button">Booking</summary>
  <div class="dc-menu__list">
    <button class="dc-menu__item">Change time</button>
    <button class="dc-menu__item dc-menu__item--danger">Cancel booking</button>
  </div>
</details>
```

It opens without a script. `components.js` closes it with Escape or a click outside. Two actions or fewer? Show them as buttons instead.

## Dialog

Stops people for one short question, mostly before something that can't be undone.

```html
<dialog class="dc-dialog" id="cancel" aria-labelledby="cancel-title">
  <h2 class="dc-dialog__title" id="cancel-title">Cancel Olive's booking?</h2>
  <p>Sam gets a text saying the 1:00 spot is cancelled.</p>
  <div class="dc-dialog__actions">
    <button class="dc-button">Keep booking</button>
    <button class="dc-button dc-button--danger">Cancel booking</button>
  </div>
</dialog>
```

Open it with `showModal()`, so the browser keeps the keyboard inside it and Escape closes it. The title asks the question, and each button says what it does, never "Yes" or "OK". Long forms get their own page.
