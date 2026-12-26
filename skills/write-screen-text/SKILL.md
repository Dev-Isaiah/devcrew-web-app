---
name: write-screen-text
description: 'Write clear buttons, labels and empty screens. Say "what should this button say", "fix the wording". Use automatically when a new screen or form is built.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: content-designer
  level: basic
---

# Write screen text

> **In plain English:** Put the right short words on each screen so people know what it is and what to do, without reading a manual. Like good road signs: short, in the same place, and they tell you where you're going.
>
> **Use it when:** a screen is new, or people misread it.
> **You get:** a table of old and new words per screen, and the code changes.
> **Usually takes:** 20 to 45 minutes per screen.
> **Phase:** Design and Build

**Project rules win.** Follow the project's voice chart and word list (often `docs/design/voice.md`) if it exists. Keep words the users' industry uses.

**Project state:** Read the project state first, if the project has one (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**How to write:** before you write anything people will read, open `../ask-the-crew/references/sound-human.md`. Do its read-back pass on the draft before you hand it over.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## When to use

- Every new screen, form, menu or message.
- When people ask "what does this do?" or tap the wrong thing.

Error messages have their own skill: `fix-error-messages`.

## Workflow

```
Screen text progress:
- [ ] 1 Say the screen's one job in a sentence
- [ ] 2 List every piece of text on it, in reading order
- [ ] 3 Rewrite each with the patterns
- [ ] 4 Cut: remove every word that doesn't help
- [ ] 5 Read it aloud and check it with a screen reader
- [ ] 6 Update the code and the word list
```

### 1. One job

"This screen lets a new user create an account." If you can't say it, the screen needs `plan-screens` first.

### 2. List the text

Title, headings, labels, hints, buttons, links, empty state, loading, success, menus, tooltips, image descriptions, the page title in the browser tab.

### 3. Patterns

Use `references/text-patterns.md`. The short version:

| Element | Pattern |
|---|---|
| Title | Says what the screen is for, in the users' words ("Create your account") |
| Button | Starts with a verb, 1 or 2 words, 3 at most; matches the title ("Create account"); says what happens, never "OK" or "Submit" when a verb fits |
| Pair of buttons | Both say what they do ("Delete file", "Keep file"), not "Yes" and "No" |
| Label | Above or beside the box, always visible; never only a placeholder inside the box |
| Hint | Under the label: an example, the format, or why we ask |
| Empty screen | "To do X, do Y" plus the button; or "When X happens, you'll see it here" |
| Waiting | "Saving..." (verb + ing) |
| Done | "Changes saved" (noun + past verb); skip if the screen already shows it |
| Link | Says where it goes ("View invoice"), never "Click here" |
| Icon-only button | Has a hidden name for screen readers and a tooltip |

### 4. Cut

Aim to lose at least half the words on each screen, then read it again and look for more. Cutting lowers the noise, lets the important words stand out and fits more on one screen. Too many words also make a screen look harder than it is, so people skip all of it.
Four passes, in this order: does it **help** the person right now, is it **short**, does it sound like **a person talking** (say it aloud to someone who's never seen the app), is it **clear**? If the shortest version turns cold or vague, go back one.

- **Happy talk goes.** Welcome paragraphs and "we're so excited" text that says how great we are without saying anything useful. Test: if you can hear "blah blah blah" while reading it, cut it. A mission statement never goes on the main screen.
- **Instructions go.** Nobody reads them until they're already stuck. Make the screen explain itself; if a note must stay, cut it to the bare minimum.
- **Put each note where people act on it.** A note about the last field goes at the last field, not at the top. Same for hints and errors.
- **Keep the useful facts.** How long it takes ("2 minutes"), what this form is not for, and a link to the right place ("Need a reply? Contact support").
- **Drop "please" and "simply"** unless the voice chart asks for them.


### Make it easy to scan

People scan for their own words, skim headings and first sentences, and only then read. On longer screens (settings, help, pricing):

- Use more headings than you think. Each level clearly bigger than the one below, with a heading closer to its own section than to the one above it.
- Turn any list hidden in a sentence ("easy entry, custom fields, lower cost") into bullets.
- Bold only a few key words; bold everywhere means bold nowhere.
- Short paragraphs; one sentence is fine.
- Name links and menu items in the users' words, not the team's ("Ask for more time", not "Form 224B extension").

### 5. Read aloud

Read the screen top to bottom out loud. Then listen with a screen reader. Buttons and links must make sense on their own.

### 6. Update

Change the text in the code. Add new product words to the word list in `docs/design/voice.md`. If the app will be translated, keep text in the translation files and leave room for longer words (German can be about a third longer).

## Output

```markdown
# Screen text: <screen>

| Where | Old | New | Why |
|---|---|---|---|
| Main button | Submit | Create account | Says what happens; matches title |
```

Plus the code changes by file.

## Common mistakes

- Clever or cute words where plain ones would do. People scan; jokes slow them down.
- "Next" on a button that takes money. Say what really happens: "Pay $29 now".
- Steps in the wrong order. Write them in the order they're done: "Go to Settings, then turn on Location", not "Turn on Location in Settings".
- A warning nobody can act on. A good warning is needed, says why, says what to do, and makes the safe choice the easy one. Before something risky, ask something only a person who understood could answer ("Type the shop's name to delete it").
- The same thing called two names ("project" here, "workspace" there).
- Placeholder text as the only label. It disappears as soon as people type.
- Title Case On Every Word. Sentence case is easier to read (unless the platform or brand says otherwise).
- Instructions to make up for a confusing screen. Fix the screen.
- Help text at the top of a form for something that happens at the bottom.
- A welcome paragraph or mission statement as the first thing people see.

## Stays human

The user approves the words for anything legal, about money, or about safety. Don't make promises the product can't keep.

## Next step

- Error messages: `fix-error-messages`.
- Confusing screens, not only words: `check-usability`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
