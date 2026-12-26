---
name: fit-every-screen
description: 'Make your site work well on phones, tablets and computers, in every browser. Say "it looks bad on my phone", "make it responsive", "it breaks in Safari". Use automatically before shipping a new screen.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: ui-designer
  level: intermediate
---

# Fit every screen

> **In plain English:** One website has to feel right in a hand, on a couch and at a desk. Think of water in a glass: same water, different shape. The content stays the same and the layout changes to fit.
>
> **Use it when:** a screen looks wrong at some size or in some browser, or before a new screen ships.
> **You get:** a fit list (what breaks, where, what to change) and the fixes.
> **Usually takes:** 30 to 60 minutes per flow.
> **Phase:** Design (again before Ship)

**Project rules win.** Use the project's own breakpoints (the widths where the layout changes) and supported browser list if it has them.

**Project state:** Read the project state first, if the project has one (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Workflow

```
Screen fit progress:
- [ ] 1 Listed who uses which screen on what device
- [ ] 2 Opened every screen at 4 widths
- [ ] 3 Ran the "must" checks
- [ ] 4 Used the extra room on computers
- [ ] 5 Tried the real browsers
- [ ] 6 Wrote the fit list and fixed the musts
```

### 1. Who, where

One line per kind of user: "Customers book on phones and computers. The owner uses a computer all day." It decides which size gets the most care. Every screen still has to work at every size.

### 2. Four widths

| Width | Stands for |
|---|---|
| 320 px | The smallest phone, and a computer zoomed to 400% (an accessibility rule, WCAG 1.4.10) |
| About 390 px | A normal phone |
| About 820 px | A tablet, or half a computer window |
| 1280 px and up | A computer |

Then drag the window slowly from narrow to wide. Layouts often break *between* the sizes people test. Change the layout where the content starts to look wrong, not at the width of a certain phone.

### 3. "Must" checks (every size)

| Check | Rule |
|---|---|
| No sideways scrolling | Text fits in one column at 320 px. Only big tables, maps and images may scroll sideways, inside their own box |
| Tap size | At least 24 x 24 CSS px (WCAG 2.5.8). Aim for 44 x 44 on anything people tap often |
| No hover-only | Everything that shows on hover also shows on tap and on keyboard focus |
| Keyboard | Everything works without a mouse, and Esc closes pop-ups (deep check: `check-accessibility`) |
| Browser Back | Goes one step back and never loses typed work. Every main page has its own address |
| Text size | Still works at 200% zoom. Never turn off pinch zoom |
| Typing on a phone | The right keyboard comes up, and the open keyboard never covers the field or the button |
| Safe edges | Nothing important sits under the notch or the home bar |
| Reduced motion and dark mode | If the person asked their device for less motion, big movement is off. If the app offers dark mode, it follows the device by default |

How to fix each one: `references/screen-rules.md`.

### 4. Use the room on computers

A phone layout stretched, or a thin strip in the middle of a wide screen, is not a computer layout. Ask what the extra room can save people:

- Show more at once: a week instead of a day, a list next to the details.
- Swap the bottom bar or menu button for a top bar or sidebar.
- Let work tools be denser, and add keyboard shortcuts for repeated jobs.
- Keep reading text to about 45 to 75 characters a line.

### 5. Real browsers

At least Chrome, Safari and Edge or Firefox on a computer, plus Safari on an iPhone and Chrome on an Android phone. A small window on your computer is a good first check, but it misses the on-screen keyboard, the notch and Safari's quirks. No device at hand? Say it wasn't checked.

- **Before using a new browser feature**, check its support on MDN. "Baseline Widely available" is safe to use without a backup plan.
- **Pick 3 or 4 devices** that cover most of your visitors (look in your numbers), starting with the smallest, and try at least one real phone in your hand.
- **Other languages coming?** Get a few translated labels early. German runs longer and breaks buttons.
- A narrow window isn't always a phone. It may be a computer zoomed in for someone with weak eyes, using a keyboard.
- **Links opened inside other apps** (Instagram, Facebook, LinkedIn) use a small built-in browser. Google blocks "Sign in with Google" in those, so offer email sign-in too, or tell people to open the page in their browser.

### 6. Fit list

Use the table in Output. Musts first, then the fixes that take the least work.

## People ask for "an app"

First ask what they want it for. A website people can **add to their home screen** often covers it: its own icon, its own window, and alerts. It needs a small settings file (a web app manifest); see `references/screen-rules.md`. Apps for the App Store or Google Play are outside what DevCrew covers, so say so plainly.

## Output

```markdown
# Screen fit: <site>, <date>

Checked: <widths, browsers, real devices> | Not checked: <what's missing>

| # | Screen | Width or browser | What breaks | Change | Must or nice |
|---|---|---|---|---|---|
| 1 | Booking | 320 px | Time buttons run off the right side | Wrap to 2 per row | Must |
```

Save it as `docs/design/screen-fit.md` and add the musts to the task list.

## Common mistakes

- **Only checking your own laptop and phone.**
- **Hiding features on phones.** People expect the same things in a different layout. Move it, don't remove it.
- **Building for one phone model.** Sizes change every year.
- **Turning off zoom** to stop a layout from breaking. People who need bigger text are locked out.
- **`height: 100vh` on phones.** The browser's own bars cover the bottom, often right where the main button is.

## Stays human

- Which size gets the most care, and which old browsers to stop supporting.

## Next step

- Navigation needs reshaping → `plan-screens`. Slow on phones → `check-page-speed`. Deeper accessibility check → `check-accessibility`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
