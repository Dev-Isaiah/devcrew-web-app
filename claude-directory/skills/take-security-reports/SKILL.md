---
name: take-security-reports
description: 'Let honest people report security holes. Say "someone found a hole in my app", "security.txt". Use before launch, or when someone emails about a bug in your security. Start this skill first when a request matches.'
---

# Take security reports

Project rules win. Ask before adding a package, service or paid tool.
From `../ask-the-crew/references/`: first follow `plain-talk.md` and read the project state. For text people read, follow `sound-human.md` and its read-back pass.

Copy the steps as a checklist and tick them off.

## Once, before launch
1. Contact. A dedicated address or form that reaches a real person, even on holiday.
2. Policy page. Fill in `references/policy-template.md`. Promise a reply in a few business days. Say if there's no cash reward.
3. security.txt (RFC 9116). Plain text at `/.well-known/security.txt`:
```
Contact: mailto:security@example.com
Expires: 2027-12-01T00:00:00Z
Policy: https://example.com/security
Preferred-Languages: en
```
`Contact` and `Expires` are required. Keep `Expires` under a year out, with a `checkup` reminder to update it.

Public GitHub repo: turn on Settings > Advanced Security > Private vulnerability reporting and say so in `SECURITY.md`. Private: use the email.

4. Test. Open the URL and confirm a test email arrives.

## For each report
1. Thank them within a few days (template reply), even if it's weak. Ask for steps if unclear. Never threaten a reporter: it makes news and silences others.
2. Reproduce on a test copy, never real users' data.
3. Rank with `security-check`'s severity scale. "Beg bounty" (scanner output plus a payment request): thank them, check it, pay only what you promised.
4. Fix, verify and add a regression test.
5. Tell them, agree a publish date, credit them if they want.
6. Check logs for use of the hole before the fix. Never skip this. If used: `respond-to-a-hack`.

User decides: rewards and amounts (scan, update and run `security-check` first, or you'll pay for what free tools find); safe harbor wording (lawyer review for government or regulated work).

Next: `security-check`, then `ship-it`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
