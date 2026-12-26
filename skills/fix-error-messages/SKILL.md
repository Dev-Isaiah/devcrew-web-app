---
name: fix-error-messages
description: 'Rewrite errors so people know what to do. Say "the error message is confusing", "something went wrong". Use automatically when a form or action is built, or when support requests quote a confusing error.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: content-designer
  level: intermediate
---

# Fix error messages

> **In plain English:** When something goes wrong, tell people how to fix it in plain words, right where the problem is, without blaming them. Like a good mechanic: "Your tire is flat. I can patch it in 10 minutes."
>
> **Use it when:** a feature has errors people don't understand, or before shipping any form.
> **You get:** an error table (when it happens, old text, new text, kind, where it shows) and the code changes.
> **Usually takes:** 30 to 60 minutes per feature.
> **Phase:** Build

**Project rules win.** Follow the project's voice chart (`docs/design/voice.md`). Legal, payment and security errors may have required wording; keep it and ask before changing.

**Project state:** Read the project state first, if the project has one (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**How to write:** before you write anything people will read, open `../ask-the-crew/references/sound-human.md`. Do its read-back pass on the draft before you hand it over.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## When to use

- After building a form, upload, payment, sign-in or any action that can fail.
- When the same error shows up again and again in support requests.

## Workflow

```
Error message progress:
- [ ] 1 List every way the feature can fail
- [ ] 2 Prevent the ones you can
- [ ] 3 Sort the rest: inline, detour or blocking
- [ ] 4 Rewrite each with the pattern
- [ ] 5 Check placement, input kept, screen readers, no secrets leaked
- [ ] 6 Update the code
```

### 1. List failures

Search the code for thrown errors, catch blocks, validation rules and "Something went wrong". Add the failures that have no message yet: offline, timeout, no permission, item deleted by someone else, file too big, session expired.

### 2. Prevent first

The best error never appears. Pick a date with a date picker instead of typing it, limit file types in the picker, show the password rules before people type, disable impossible choices with a reason.

More ways to prevent the error:
- **Accept every reasonable format and clean it up in code.** A phone field takes "(415) 555-1212", "4155551212" and "415-555-1212". A color field strips a pasted "#". An email field pulls the address out of "Jane Smith <jane@x.com>". Rejecting a format the person typed correctly is our bug, not theirs.
- **Make the wrong choice impossible.** A year-of-birth dropdown can't hold a future year; a text box can.
- **Fix it before you report it.** A search with no results can show close matches; an empty search can show something useful instead of an error.
- **Check rules live where you can** (password rules ticking off as they're met), so the error never has to fire.
- **Warn before an obvious slip** ("You mentioned an attachment but didn't attach a file").
- **Pop-up error boxes are the lazy choice.** Show errors only when the system itself can't cope, and in place.

### 3. Three kinds

| Kind | When | Where it shows |
|---|---|---|
| Inline | One field or item has a problem; they can fix it right there | Next to the field, after they leave it or press the button |
| Detour | They must go somewhere else first (verify email, add payment method) | Above the content, with a link that takes them there and brings them back |
| Blocking | Nothing works (offline, server down, no access) | Full screen or banner, with when it will come back or what to try |

### 4. Pattern

Order: **what to do, then why (only if it helps), then one action.**

| Instead of | Write |
|---|---|
| Invalid email | Enter an email address like name@example.com |
| Error 403 | You don't have access to this project. Ask its owner to invite you. |
| Upload failed | This file is over 10 MB. Choose a smaller file or compress it. |
| Something went wrong | We couldn't save your changes. Check your connection and try again. [Try again] |
| Session expired | You were signed out to keep your account safe. Sign in to continue; your draft is saved. |

Rules:
- No blame ("you entered wrong..."). Say what's needed.
- Talk about the thing, not the person: "That code has expired", not "You used an old code". On the sign-in page, one message for both: "Email or password is incorrect" (`add-login` says why).
- **One problem:** take people to it. **Several:** a list at the top with a link to each, and the count in the page title.
- Send it to someone who can act. A customer can't fix your server settings, so tell them what *they* can do and tell yourself the rest in an alarm.
- Avoid "invalid", "illegal", "failed", "fatal", error codes and stack traces. If support needs a code, put it small at the end ("Ref: A12F").
- For blocking errors, say when it's likely back or what to check, if you know.
- Never say "try again" if trying again won't help.
- Keep it calm. No exclamation marks, no jokes about the user's problem.

### 5. Check

- **Placement:** next to the problem; the first error gets focus or a summary at the top links to each one.
- **Not color alone:** an icon and words as well as red.
- **Input kept:** never clear what they typed (except passwords and card security codes).
- **Screen readers:** the error is linked to its field and announced.
- **Safety:** messages never show secrets, internal paths or database details; sign-in errors don't reveal whether an account exists (see `security-check`).

### 6. Update

Change the code and add any new wording to the voice chart's word list.

## Output

```markdown
# Error messages: <feature>

| When | Kind | Old | New | Where | Action |
|---|---|---|---|---|---|
| Email has no @ | Inline | Invalid email | Enter an email address like name@example.com | Under the email field | None |
```

Plus the code changes by file.

## Common mistakes

- One generic "Something went wrong" for every failure.
- Showing errors before people finish typing.
- Errors far from the problem (a toast at the top for a field at the bottom).
- Clearing the form after a server error.
- Exposing technical details that help attackers more than users.

## Stays human

The user approves wording for money, legal, health and security errors.

## Next step

- Feedback around the error (loading, retry, undo): `add-feedback`.
- Accessibility of forms and errors: `check-accessibility`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
