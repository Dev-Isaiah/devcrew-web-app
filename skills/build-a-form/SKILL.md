---
name: build-a-form
description: 'Build a form people can finish. Say "build a form", "a page where people fill in their details", "settings page", "form errors". Use automatically when a page asks people to type or choose, even a brand new page.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: frontend-engineer
  level: intermediate
---

# Build a form

> **In plain English:** A form is a conversation. Ask only what you need, in plain words, say exactly what's wrong when an answer doesn't fit, and never make people type it all again. Check answers in the browser to be helpful, and again on the server because the browser can be faked.
>
> **Use it when:** a screen asks the user to type or choose something.
> **You get:** a working form, server checks, a field list with rules, and tests.
> **Usually takes:** 30 minutes to 3 hours.
> **Phase:** Build

**Project rules win.** Use the project's form library, schema tool and components.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**Look up current APIs.** Check the form library's and framework's current docs (Context7) before writing code.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

**Building this from a ticket?** Read the whole ticket first, and list its limits ("3 bookings at most") next to the fields. A limit is part of the form. If you leave one for later, say so by name at the end.

## Workflow

```
Form progress:
- [ ] 1 Field list: each field, why it's needed, its rules
- [ ] 2 One shared rule set (schema) for browser and server
- [ ] 3 Labels, hints, input types and autofill
- [ ] 4 Errors next to fields, plus a summary
- [ ] 5 Server check, then save
- [ ] 6 No double submit; typed values kept on failure
- [ ] 7 Tests
```

### 1. Ask less

For each field write why you need it. No reason? Remove it. Don't ask for the same thing twice in one flow. Optional fields say "(optional)" in the label; don't mark required fields with asterisks. One column.
Also ask: can the person **answer it from memory**? A question that sends them to a drawer loses them. When answers differ by kind of person, ask the one question that splits them first, then show only what fits.

**Long forms: one question per page.** For sign-up flows, applications and checkouts, ask one thing per page, with the question as the page heading, a back link and a "Continue" button ("Save and continue" when it saves). Short forms (log in, contact) stay on one page. Allow "I don't know" when that's a real answer.

**Check answers page** before the final send on anything longer than a few fields: each answer with a "Change" link that comes back here, skipped optional answers as "Not provided", a clear note that nothing is sent until they confirm, and a button that names the action ("Confirm and send").

### 2. One set of rules

Write the rules once (a schema, for example Zod in TypeScript) and use the same rules in the browser and on the server. Why: the browser check is for speed; **the server check is the real one**, because anyone can skip your screen and send anything.

### 3. Labels and inputs

- A visible label for every field. Placeholder text is not a label (it disappears when typing).
- Labels sit above the field, in sentence case, no colon at the end.
- Hints under the label: one short sentence, no links ("We'll only use this to send your receipt").
- Right input type and autofill: `type="email"`, `autocomplete="email"`, `"postal-code"`, `"new-password"`, `"one-time-code"`. On phones this brings up the right keyboard; autofill is also required for accessibility (WCAG 2.2, 1.3.5).
- **Numbers:** use `type="text"` with `inputmode="numeric"` (or `"decimal"`), not `type="number"`. Why: the number box changes value when people scroll or press arrow keys by accident.
- `spellcheck="false"` on emails, names and reference codes, so the browser doesn't "correct" them.
- Size the box to the answer: a postcode-sized box for a postcode, a full-width box for an address line.
- Don't use `maxlength`: it silently cuts pasted text. Say the limit in the hint and check it on submit instead.
- Allow paste everywhere, including passwords and codes.
- Don't split names into first/last unless you must; don't force formats for phone numbers. Strip extra spaces, dashes and punctuation from codes and phone numbers yourself instead of showing an error.
  One box for the full name takes any letters, spaces and marks. Want to be friendly? Ask "What should we call you?"

| Asking for | Use |
|---|---|
| One choice from a short list | Radio buttons, none picked in advance, alphabetical unless there's a reason |
| Several choices | Checkboxes with "Select all that apply"; a "None of these" option goes last, after "or", and clears the others |
| A date people know (birthday) | Three boxes: day, month, year (`bday-day`, `bday-month`, `bday-year`), hint "For example, 27 3 2007", accept month names, never jump between boxes automatically |
| A date to pick (booking) | A date picker, with typing still allowed |

### 4. Errors that help

- Check when the user submits, not when they leave a field and not on every key press. Why: errors popping up while someone is still filling in the form interrupt them and confuse screen reader users. (A live character count is the exception.)
- Turn off the browser's own pop-ups (`novalidate` on the form) and show your own messages, so they look and read the same everywhere.
- Error text next to the field, after the label and hint, with a red border; keep what they typed.
- Say how to fix it. Empty field: an instruction ("Enter your email address"). Wrong answer: a description ("Email address must include an @", "Age must be a whole number, like 30", "Name must be 35 characters or less").
- Avoid: "invalid", "valid", "required", "please", "sorry", "oops", "forbidden", "you forgot", "an error occurred", "this field is required". (`fix-error-messages`)
- Dates: nothing entered, "Enter your date of birth"; part missing, "Date of birth must include a month"; impossible, "Date of birth must be a real date". Highlight only the box that's wrong.
- On submit with errors: a summary at the top headed "There is a problem", linking to each field, and focus moves there. Use it even for one error. Word each error the same in the summary and next to the field.
- Add "Error: " to the start of the page title, so screen readers announce it right away.
- Errors are linked to the field for screen readers and don't rely on red color alone.

### 5. Server side

The server: checks the user is allowed (`add-login`), runs the same rules, ignores fields it didn't ask for, and works out prices, totals and owners itself. Never trust a price, role or user ID sent by the form. Why: a user can change any value before sending.

### 6. Sending

- Stop double sends without greying out the button: ignore a second click while the first is sending and show "Saving...". Why: double clicks create double orders, and disabled buttons are hard to see and leave people unsure why nothing works.
- The button says what it does ("Save and continue", "Pay £20"), sentence case, one main button per page.
- For payments and orders, also use an idempotency key on the server so a repeat request does nothing (`connect-a-service`).
- If saving fails: keep everything typed, show what happened and what to do.
- On success: say so, and go where the user expects.
- Say what happens next and when: "We'll email you by Friday."

### 7. Tests

Good input saves; each bad input shows the right error; the server rejects bad input even when the browser check is skipped; double submit saves once; keyboard-only users can complete it.

Full checklist: `references/form-checklist.md`.

## Common mistakes

- **Checking only in the browser.**
- **Placeholder instead of label.**
- **Clearing the form on error.**
- **Blocking paste.** Breaks password managers and makes people weaker passwords.
- **Trusting hidden fields** like price or user ID.
- **Errors that appear as you tab past a field.**
- **`type="number"` for things that aren't amounts** (card numbers, codes, phone numbers).
- **Asterisks and "invalid".** Say "(optional)" and say how to fix it.

## Stays human

- Deciding which fields are truly needed (and whether any personal data needs `legal-check`).

## Next step

- The same page shows saved data (open times, a list) → `load-data-on-screens`.
- Wording → `write-screen-text`. Review → `check-frontend-code` and `security-check`. Saving the data → `build-an-endpoint`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
