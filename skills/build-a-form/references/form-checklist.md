# Form checklist

Every line is yes/no.

## Fields
- [ ] Every field has a reason; optional fields say "(optional)"
- [ ] One column, one question per line
- [ ] Visible label on every field (not just a placeholder)
- [ ] Right input type, keyboard and autocomplete value
- [ ] Paste allowed everywhere

## Rules
- [ ] One rule set (schema) shared by browser and server
- [ ] Server runs the rules again, always
- [ ] Server ignores fields it didn't ask for
- [ ] Server works out prices, totals, owners and roles itself

## Errors
- [ ] Checked on leaving a field or on submit, not on every key press
- [ ] Error next to the field, saying how to fix it
- [ ] Summary at the top on submit ("There is a problem"), linking to each field; focus moves there; same wording as the field errors
- [ ] Page title starts with "Error: " while errors show
- [ ] Errors linked to fields for screen readers; not color alone

## Sending
- [ ] Button disabled and shows progress while sending
- [ ] Idempotency key for orders and payments
- [ ] Typed values kept when saving fails
- [ ] Clear success message and next step

## Access
- [ ] Can be completed with keyboard only
- [ ] Works with password managers and autofill
- [ ] Works at 200% text size and on a phone

## Tests
- [ ] Good input saves
- [ ] Each rule shows its error
- [ ] Server rejects bad input sent directly (browser check skipped)
- [ ] Double submit saves once
