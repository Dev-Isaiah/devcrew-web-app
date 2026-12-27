---
name: fix-error-messages
description: 'Rewrite errors so people know what to do. Say "the error message is confusing", "something went wrong". Use automatically when a form or action is built, or when support requests quote a confusing error. Start this skill first when a request matches.'
---

# Fix error messages

Use after building anything that can fail (form, upload, payment, sign-in) or when support requests repeat an error.

Project rules win: follow the voice chart (`docs/design/voice.md`). Ask before changing required legal, payment or security wording. First read `../ask-the-crew/references/plain-talk.md` and read any project state. Before writing, open `../ask-the-crew/references/sound-human.md`; do its read-back pass before handing over.

Copy the steps as a checklist and tick them off.

1. **List failures.** Search for thrown errors, catch blocks, validation rules, "Something went wrong". Add ones with no message: offline, timeout, no permission, deleted by someone else, file too big, session expired.
2. **Prevent first.**
   - Accept every reasonable format and clean it in code.
   - Make wrong choices impossible (date picker) or disable them with a reason.
   - Show password rules before typing; tick them off live.
   - No results: show close matches. Empty search: show something useful.
   - Warn before obvious slips (missing attachment).
   - Show errors only when the system can't cope, in place, never in pop-ups.
3. **Sort the rest.**

| Kind | When | Where |
|---|---|---|
| Inline | One field or item, fixable there | Next to it, after they leave it or press the button, never mid-typing |
| Detour | Must go elsewhere first (verify email) | Above the content, with a link there and back |
| Blocking | Nothing works (offline, no access) | Full screen or banner: when it's back, if known, or what to try |

4. **Rewrite:** what to do, why (only if it helps), one action. "You were signed out to keep your account safe. Sign in to continue; your draft is saved." (only if it is)
   - No blame: "That code has expired", not "You used an old code".
   - Sign-in has one message: "Email or password is incorrect" (see `add-login`).
   - One problem: take people to it. Several: list at the top linking to each, count in the page title.
   - Tell customers what they can do; send what only you can fix to an alarm.
   - Avoid "invalid", "illegal", "failed", "fatal", error codes, stack traces. Code needed for support: small, at the end ("Ref: A12F").
   - Never say "try again" if it won't help.
   - No exclamation marks, jokes or catch-all message.
5. **Check.**
   - No far-off toasts. Focus goes to the first error or top summary.
   - Icon and words, not color alone.
   - Never clear input, even after a server error (except passwords and card security codes).
   - Error linked to its field and announced to screen readers.
   - No secrets, internal paths or database details; sign-in never reveals whether an account exists (`security-check`).
6. **Update** the code. Add new wording to the voice chart's word list.

**Output:** this table, plus code changes by file.

```markdown
# Error messages: <feature>

| When | Kind | Old | New | Where | Action |
|---|---|---|---|---|---|
```

**The user approves** money, legal, health and security wording.

**Next:** `add-feedback` (loading, retry, undo), `check-accessibility`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
