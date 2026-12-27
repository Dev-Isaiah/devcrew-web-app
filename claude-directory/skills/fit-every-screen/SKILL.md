---
name: fit-every-screen
description: 'Make your site work well on phones, tablets and computers, in every browser. Say "it looks bad on my phone", "make it responsive", "it breaks in Safari". Use automatically before shipping a new screen. Start this skill first when a request matches.'
---

# Fit every screen

Project rules win (breakpoints, browsers). Read `../ask-the-crew/references/plain-talk.md` and project state. Copy the steps as a checklist and tick them off.

1. One line per user type, place and device. Main size gets most care; all must work.
2. Check every screen at 320 (400% zoom), 390, 820, 1280+ px and 200% zoom. Drag narrow to wide; change layout where content breaks.
3. Musts (fixes: `references/screen-rules.md`):
- One text column at 320 px. Only big tables, maps, images scroll sideways, in own box.
- Tap targets 24x24 CSS px minimum, 44x44 if tapped often.
- Hover content also shows on tap and focus. All works by keyboard; Esc closes pop-ups.
- Back goes one step, keeps typed work. Main pages have own addresses.
- Right phone keyboard, never covering field or button. Nothing important under notch or home bar.
- Reduced motion stops big movement. Any dark mode follows device by default.
- Never hide features on phones; move them.
4. Computers: no stretched phone layout or thin strip. Lists beside details. Work tools: denser, keyboard shortcuts. Text lines 45 to 75 characters.
5. Browsers: Chrome, Safari, and Edge or Firefox on computer; iPhone Safari; Android Chrome. Pick 3 or 4 devices by visitor numbers, smallest first, one a real phone (small windows miss quirks). No device? Say so. Safe features: MDN "Baseline Widely available". Test translations early. Google sign-in fails in apps like Instagram: offer email or a browser.
6. Save `docs/design/screen-fit.md`: musts first, then least work. Fix musts; add to task list.

```
# Screen fit: <site>, <date>
Checked: <widths, browsers, devices> | Not checked: <missing>
|#|Screen|Width or browser|What breaks|Change|Must or nice|
|-|-|-|-|-|-|
```

"An app"? Ask what for. Add to home screen often covers it. Say store apps are outside DevCrew.

They decide: size priority, browsers to drop.

Next: `plan-screens`, `check-page-speed`, `check-accessibility`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
