---
name: check-accessibility
description: 'Check that people with disabilities can use a screen. Say "is this accessible", "WCAG", "ADA". Use automatically before shipping any screen or flow, or after a redesign.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: accessibility-specialist
  level: basic
---

# Check accessibility

> **In plain English:** Make sure people who can't see well, can't use a mouse, or can't hear can still use the app. Like checking a building has ramps, wide doors and signs in braille, not just stairs.
>
> **Use it when:** before shipping a screen or flow, or after a redesign.
> **You get:** a findings table ranked by who is blocked, with the rule, fix and how to recheck.
> **Usually takes:** 30 to 60 minutes per flow.
> **Phase:** Build (again before Ship)

**Project rules win.** If the project has a stated accessibility target (WCAG 2.1 AA for a contract, for example), check against that.

**Project state:** Read the project state first, if the project has one (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## When to use

- Every new or changed screen, before it ships.
- Required, not optional, when customers are schools, governments or big companies, or the app is sold in the EU (European Accessibility Act). Laws vary; `legal-check` covers which apply.

To make the checks run automatically on every change, add an automatic checker (such as axe) to the project's tests after this.

## Workflow

```
Accessibility check progress:
- [ ] 1 Pick the flow, browsers and screen sizes
- [ ] 2 Automatic scan (zero errors does not mean accessible)
- [ ] 3 Keyboard-only pass
- [ ] 4 Zoom, text size and small screen
- [ ] 5 Color, contrast and motion
- [ ] 6 Short screen reader pass
- [ ] 7 Forms, errors, time limits, sign-in
- [ ] 8 Rank findings and write fixes
```

### 0. First, fix what confuses everyone

Accessibility is usability for people who use the product differently. Anything that confuses most people will confuse people with disabilities more, and it is harder for them to recover (imagine fixing a broken sign-in without seeing the screen). So if `check-usability` or `watch-users-try` hasn't run on this flow, run it too. Meeting every WCAG rule on a confusing screen still leaves people stuck.

### 1. Flow and devices

Check whole tasks ("sign up and create the first invoice"), not single pages. Note which browsers and sizes you check (at least one computer and one phone).

### 2. Automatic scan

Run axe DevTools or Lighthouse in the browser, with WAVE as a second opinion. Scan each state too: errors showing, dialog open, menu open.

Fix what they find, but remember: scanners catch only part of the problems. A perfect score is a start, not a pass. Scanners say which rule is broken, not how to fix it in this design; when Claude proposes a fix, a person who knows accessibility reviews it (and listens to it with a screen reader) before it ships.

### 3. Keyboard only

Put the mouse away. Use Tab, Shift+Tab, Enter, Space, arrow keys and Esc.
- Can you reach and use everything? Nothing reachable only by mouse or hover.
- Is the focus always visible and not hidden behind sticky headers?
- Does the order make sense (follows reading order)?
- Can you get out of every dialog and menu (Esc), and does focus go back where it was?
- Is there a "Skip to main content" link on pages with long menus?

### 4. Zoom and size

- Browser zoom to 200%: nothing cut off or overlapping. 400% (or 320 px wide): one column, no sideways scrolling for text.
- Browser text size at its largest setting: text grows and still fits.
- Text spacing increased: nothing breaks.

### 5. Color, contrast, motion

- Text contrast at least 4.5:1 (3:1 for large text); icons, input borders and focus rings at least 3:1.
- Nothing shown by color alone (errors, required fields, chart lines, links in text).
- Reduced motion respected; nothing flashes more than 3 times a second.
- Tap targets at least 24 x 24 CSS px, bigger for frequent actions (see `fit-every-screen`).

### 6. Screen reader (short pass)

Turn on the device's screen reader and do the task once (VoiceOver on Mac and iPhone, Narrator on Windows, TalkBack on Android; all are built in). Check that every button and link says what it does, images have useful descriptions (or are hidden if decorative), headings are real headings, and changes (errors, "Saved") are announced.

### 7. Forms, errors, time, sign-in

- Every input has a visible label tied to it; required fields are marked in words.
- Errors say what to fix, next to the field, and are announced (see `fix-error-messages`).
- Time limits can be turned off or extended.
- Sign-in doesn't require remembering or retyping codes from memory; password managers and paste work.
- The same help link sits in the same place on every page.
- People aren't asked for the same information twice in one flow.

The full AA list is in `references/wcag-aa-checklist.md`.
Mistakes that scanners miss and that turn up in almost every app: `references/common-traps.md`. Read it when fixing, or when a screen passes the scan but still feels wrong.

### 8. Rank and fix

| Rank | Meaning |
|---|---|
| Blocker | Some people can't finish the task at all (keyboard trap, unlabeled button, no focus) |
| Serious | They can finish, with real difficulty |
| Minor | Annoying but not stopping anyone |

## Output

```markdown
# Accessibility check: <flow>, <date>, <browsers and sizes>

Scanner results: <tool>: <n> issues (fixed: <n>)

| # | Rank | Who is affected | Problem | Where | WCAG | Fix | How to recheck |
|---|---|---|---|---|---|---|---|
| 1 | Blocker | Keyboard and screen reader users | "Add" icon button has no name | Clients list | 4.1.2 | Add an accessible name "Add client" | Tab to it; screen reader says "Add client, button" |

Not checked: <what this pass did not cover, e.g. phone browsers, real users with disabilities>
```

Save as `docs/design/accessibility-<flow>.md`. Add blockers to the task list.

## Common mistakes

- Trusting the scanner score.
- Adding ARIA everywhere instead of using real buttons, links and headings. Bad ARIA is worse than none.
- Removing focus outlines because they "look ugly".
- Alt text like "image" or the file name.
- Running WCAG checks on a confusing flow and calling it done. Fix the confusion first.
- Claiming the app "is accessible" or "WCAG compliant" after one pass. Say what was checked.

## Stays human

Only people with disabilities can tell you if it truly works for them. When the app serves them directly, recruit some for `watch-users-try` and pay them. Legal claims of compliance are for the user and a lawyer, not Claude.

## Next step

- Problems in the code: `check-frontend-code`.
- Run the checks on every push: `run-tests-automatically`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
