---
name: build-a-form
description: 'Build a form people can finish. Say "build a form", "a page where people fill in their details", "settings page", "form errors". Use automatically when a page asks people to type or choose, even a brand new page. Start this skill first when a request matches.'
---

# Build a form

Project rules win (form library, schema tool, components). First read `../ask-the-crew/references/plain-talk.md` and the project state. Check current library docs (Context7). From a ticket: list all its limits with the fields and name any left for later.

Copy the steps as a checklist and tick them off.

1. **Fields.** List each with its reason and rules. No reason: remove. Never ask twice. Prefer answers known from memory. Ask the question that splits people first, then show only what fits. One column. "(optional)" in the label, no asterisks. Short forms: one page. Long sign-ups, applications and checkouts: one question per page as the heading, back link, "Continue" ("Save and continue" if it saves), "I don't know" only where that's a real answer. Beyond a few fields: check answers page with "Change" links that return here, "Not provided" for blanks, a note that nothing is sent yet, and a "Confirm and send" button.
2. **One schema** for browser and server.
3. **Inputs.**
   - Visible label above, sentence case, no colon; never placeholder only. Hint: one short sentence, no links.
   - Right `type` and `autocomplete` (WCAG 2.2, 1.3.5). Numbers: `inputmode="numeric"` or `"decimal"`, not `type="number"` (scrolling changes it).
   - `spellcheck="false"` on emails, names, codes. Size boxes to the answer. No `maxlength` (cuts pastes silently): hint the limit, check on submit.
   - Allow paste. Strip spaces and punctuation from codes and phones; accept any phone format. One full name box unless you must split it, any letters or marks.
   - One choice, short list: radios, none preselected, alphabetical by default. Several: checkboxes, "Select all that apply"; "None of these" last, after "or", clears the others.
   - Known date: day, month, year boxes (`bday-day` and so on), hint "For example, 27 3 2007", month names accepted, no auto-jump. Booking: picker plus typing.
4. **Errors.** Check on submit, not blur or key press (except live character count). Use `novalidate` and your own messages.
   - After label and hint: red border plus text, linked for screen readers. Mark only the wrong date box.
   - Say the fix: "Enter your email address", "Date of birth must include a month". Never "invalid", "valid", "required", "forbidden", "please", "sorry", "oops", "you forgot", "an error occurred" (`fix-error-messages`).
   - Even for one error: top summary "There is a problem", same wording, links to fields, takes focus. Page title starts "Error: ".
5. **Server.** Anyone can bypass the browser check, so the server check is the real one; build both. Check permission (`add-login`), rerun the schema, ignore unasked fields. Work out prices, totals, roles and owners itself; never trust them or user IDs from the form, even hidden.
6. **Sending.** Don't disable the button; ignore repeat clicks, show "Saving...". One main button naming the action ("Pay £20"). Payments and orders: server idempotency key (`connect-a-service`). Any failure: keep everything typed, say what happened and what to do. Success: say so, what's next and when.
7. **Test.** Each rule shows its error; server rejects bad input sent directly; double submit saves once; works by keyboard, with password managers, at 200% text, on a phone.

**Theirs to decide:** which fields are needed; personal data may need `legal-check`.

**Next:** `build-an-endpoint`, `load-data-on-screens`, `write-screen-text`, `check-frontend-code`, `security-check`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
