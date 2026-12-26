---
name: add-feedback
description: 'Make every tap and save answer back. Say "did it save?", "add a loading spinner", "it feels dead". Use automatically after a form, button, upload or other action is built.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: motion-designer
  level: basic
---

# Add feedback

> **In plain English:** Make the app answer back every time someone does something: "got it", "working on it", "done", or "that didn't work, here's why". Like an elevator button that lights up when pressed.
>
> **Use it when:** an action gives no sign it worked, or people tap twice.
> **You get:** a table of each interaction and the code for its missing states.
> **Usually takes:** 30 to 90 minutes per feature.
> **Phase:** Build

**Project rules win.** Use the project's existing toast, spinner and message components. If none exist, build one small set and reuse it.

**Project state:** Read the project state first, if the project has one (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## When to use

- After building any action: save, send, delete, upload, pay, sign in, toggle.
- When people double-submit, refresh to check, or ask "did it work?"

For the words in messages, use `write-screen-text` and `fix-error-messages`.

## Workflow

```
Feedback progress:
- [ ] 1 List every action in the feature
- [ ] 2 Fill the four-part table for each
- [ ] 3 Pick the feedback for each moment (now, waiting, done, failed)
- [ ] 4 Build the missing states
- [ ] 5 Try it on a slow connection and with a screen reader
```

### 1. List the actions

Every button, toggle, swipe, drag and form in the feature. Include automatic ones (autosave, sync, new message arrives).

### 2. Four parts per interaction

| Part | Question |
|---|---|
| Start (trigger) | What starts it? Does it look like it can be tapped? Does it show useful info before you tap (like an unread count)? |
| Rules | What happens, in order? What can go wrong? Can we prevent the error instead of reporting it? |
| Feedback | What does the person see (and maybe hear or feel) at each step? |
| Next time (loops and modes) | Does it remember anything? Does it change after the first use? Avoid hidden modes. |

Checks for each part:

**Start (trigger)**
- It looks like what it does in this context, and does the **same thing every time**. A button that sometimes opens a menu and sometimes doesn't breaks trust.
- **Bring the data forward:** show what's inside before the tap (unread count, upload progress on the button, "3 items" on the cart).
- **Visibility matches use:** what most people do most often is plainly visible; what some people do sometimes is easy to find; rare things can sit in a menu. A menu item is the least visible place.
- **No false look:** if it looks like a button it must act like one; if it isn't clickable, it mustn't look clickable. Use standard controls; invent a new one only as a last resort.
- **Pick the control by the job:** one action = button; on/off = switch (a plain button only if the state is obvious); a few fixed choices = segmented buttons; a range = slider or +/- buttons.
- **States to design:** default, hover (mouse), pressed or in progress (the button itself can become the progress), toggled or set, and busy in the background. Keep any status light or expanded panel right next to the control.
- **Labels only when the control can't speak for itself,** and then specific ("Save draft", not "Submit"). Call a thing the same name everywhere.
- **Automatic starts** (new message, low battery, sync, a timer) each need a way to turn them off or tune them, ideally right where they appear ("Stop showing these"), and often a manual "do it now" as well (a Sync button beside auto-sync).

**Rules**
- Write the goal as the end state ("signed in and on the dashboard", not "password typed"), then the steps in order. If you can't write the rules in a few plain lines, people won't be able to guess them either.
- **Don't start from zero:** prefill from what you know (last choice, device, time of day, location, what they did before). Never use data that could embarrass or endanger someone if it showed.
- **Let the system carry the complexity** (math, remembering, matching, searching) and keep choices few. Make the most likely next action the biggest one, and let Enter do it. If you choose a default for them, say what it is ("Snooze 15 minutes").
- **Make errors impossible where you can** (pick a date instead of typing one; accept "(415) 555-1212", "4155551212" and "415-555-1212" alike; strip a pasted "#" or "Name <email>"). Show an error only when the system itself can't cope, and try to fix it first (show close matches when a search finds nothing).
- **Fewer things, each unique:** two controls that look alike must behave alike; the same control works the same on every screen.
- Prefer changing the state in place over a new screen for each step. Wizards are for rare, one-time flows.

**Next time (loops and modes)**
- **Avoid modes.** If one is truly needed (settings, an edit view), make it its own screen with a clear way in and out, and come back to exactly where the person left. For quick one-off actions, use a mode that ends by itself (a toolbar that appears on text selection and goes away after one use).
- **Timing loops:** retries need a count and a delay, then a clear message (for example try 3 times, then say so). Polling needs a sensible interval that pauses when offline or in the background. Auto sign-out and time limits annoy people, so use them only where security needs them and warn first.
- **Spot being stuck:** if someone sits on a step or a slow load for a long time, offer help or another way (download for later, try again).
- **Remember between visits:** settings, last choices, and "Remember me" that actually remembers.
- **Change with experience (optional):** add shortcuts after a few uses, or drop beginner labels once people know the way. Bring the help back if they've been away a long time.

### 3. Feedback for each moment

| Moment | Under 0.1 s | 0.1 to 1 s | 1 to 10 s | Over 10 s |
|---|---|---|---|---|
| Waiting | Pressed state only | Pressed state, disable to stop double taps | Spinner or "Saving..." in the button | Progress bar with what's happening, and a way to cancel or leave |

| Moment | What to show |
|---|---|
| Pressed | Every tap shows a pressed state at once |
| Done | Show the result in place (the item appears, the toggle flips). Add a short "Message sent" only if the change isn't visible |
| Undo | For deletes and other big changes, prefer doing it plus "Undo" over an "Are you sure?" box |
| Failed | Say what happened and what to do, keep what they typed, offer retry (see `fix-error-messages`) |
| Background | Sync, autosave and new items show a quiet status, never steal focus |

Rules:
- Every action gets visible feedback. Sound only for things that matter (a payment went through, a message arrived), and they always follow the device's mute and settings.
- Use the least feedback that does the job. Not every save needs a toast.
- Put feedback next to the thing that was tapped, not in a far corner.
- Use the words pattern "Saving..." while working, then "Changes saved". Skip the second if the screen already shows the change.
  Buttons can carry it themselves: Pay, Paying..., Paid.
- **Say what did *not* happen when people would worry:** "The payment didn't go through. You haven't been charged."
- **"Done" must mean done.** If the work goes on in the background, say "Started. We'll email you when it's ready."
- Status messages must reach screen readers too (a live region).
- Optimistic updates (show it done right away, fix it if the server says no) only when failure is rare and easy to undo. Never for payments.
- Long jobs, and AI that works for a while: say what it's doing, how far it is, about how long, and give a stop button.

### 4. Build

Add the states to the existing components (see `references/states-checklist.md`).

### 5. Try it

Slow the network (browser devtools "Slow 4G"), force a failure, and turn on the screen reader for one pass.

## Output

```markdown
# Feedback: <feature>

| Action | Start | Rules | Feedback (now / waiting / done / failed) | Next time |
|---|---|---|---|---|
| Save profile | "Save" button | Validate, send, update | Pressed / "Saving..." in button / "Profile saved" / message above form, inputs kept | None |
```

Plus the code changes, listed by file.

## Common mistakes

- Nothing happens for two seconds, so people tap again and create two orders.
- A spinner with no end for long jobs. Show progress and let people leave.
- A success toast for every tiny change. People stop reading them.
- Clearing a form after an error. Keep what they typed.
- "Are you sure?" on every delete. Undo is kinder and safer.

## Stays human

The user decides which moments deserve sound or vibration, if any.

## Next step

- Error wording: `fix-error-messages`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
