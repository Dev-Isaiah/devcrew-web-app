---
name: take-security-reports
description: 'Let honest people report security holes. Say "someone found a hole in my app", "security.txt". Use before launch, or when someone emails about a bug in your security.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: incident-responder
  level: basic
---

# Take security reports

> **In plain English:** A clearly labeled mailbox for "your back door is open" notes. Most people who find a hole would rather tell you than use it, if they can find out how. Without one, they post it publicly or give up, and the next person who finds it might not be friendly.
>
> **Use it when:** before launch (set it up), and whenever a report comes in (handle it).
> **You get:** a security.txt and policy page, plus a report-handling routine and reply templates.
> **Usually takes:** 30 minutes to set up; 30 minutes to a few hours per report.
> **Phase:** Ship, then Live (Lock 3)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Don't add a package, service or paid tool without asking. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

**How to write:** before you write anything people will read, open `../ask-the-crew/references/sound-human.md`. Do its read-back pass on the draft before you hand it over.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Why this matters

In a well-known 2022 telecom breach, millions of customers' records were exposed through an open API, and the attacker later said they would have reported it if there had been a way to contact the company. A contact address and a few lines of rules cost almost nothing.

## Set up (once)

```
Set up progress:
- [ ] 1. Pick the contact
- [ ] 2. Write the policy page
- [ ] 3. Publish security.txt
- [ ] 4. Test it
```

### 1. Contact

A dedicated address (like `security@yourdomain`) that reaches a real person, or a form. Not a personal inbox that gets ignored on holiday.

### 2. Policy page

Use `references/policy-template.md`: what's in scope (your app and domains), what's not (other companies' services, social engineering, denial of service, physical), safe harbor (you won't take legal action against good-faith research that follows the rules), what you ask (don't access or change other people's data beyond the minimum to show the issue, give you time to fix before going public), and what they can expect (reply within a few business days, updates, credit if they want it). Say plainly if there's no cash reward; a "thank you" page is fine.

### 3. security.txt

Serve a plain text file at `https://yourdomain/.well-known/security.txt` (format from RFC 9116):

```
Contact: mailto:security@yourdomain.com
Expires: 2027-12-01T00:00:00.000Z
Policy: https://yourdomain.com/security
Preferred-Languages: en
```

`Contact` and `Expires` are required. Keep `Expires` under a year out and put a reminder in `checkup` to update it. In Next.js, put it at `public/.well-known/security.txt`.

**Code on GitHub too?** A public repo has a free private form for this: **Settings → Advanced Security → Private vulnerability reporting**. Say so in `SECURITY.md`. Private repos don't have it, so the email address does the job.

### 4. Test

Open the URL, send a test email, confirm it arrives.

## When a report comes in

```
Report progress:
- [ ] 1. Thank them within a few days
- [ ] 2. Reproduce it on a test copy
- [ ] 3. Rank it
- [ ] 4. Fix and verify
- [ ] 5. Tell them, credit them
- [ ] 6. Check whether it was used
```

1. **Thank them** (template in `references/policy-template.md`). Be kind even if the report is weak; ask for steps if unclear.
2. **Reproduce** on your own test copy, never by poking at real users' data.
3. **Rank** with `security-check`'s severity scale. Beware "beg bounty" emails that list generic scanner output and ask for payment; thank them, check the items, pay nothing you didn't promise.
4. **Fix** and add a test so it can't come back.
5. **Tell them it's fixed**, agree on when they can publish, credit them if they want.
6. **Check logs** for anyone else using the hole before the fix. If someone did and data was reached → `respond-to-a-hack`.

## Common mistakes

- **No contact at all**, or one that bounces.
- **Threatening the reporter.** It makes the news, and the next finder stays quiet.
- **Fixing silently** without checking if the hole was already used.
- **An expired security.txt.**
- **Offering prize money too early.** Fix the basics first (scan, updates, a `security-check`), or you'll pay for things a free tool finds.

## Stays human

- Whether to offer rewards (a bug bounty), and how much.
- The legal wording of safe harbor (have a lawyer read it for government or regulated work).

## Next step

- The hole was used → `respond-to-a-hack`.
- A fix is ready → `security-check`, then `ship-it`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
