---
name: set-up-email-sending
description: 'Get your app''s emails into the inbox. Say "emails go to spam", "password reset email never arrived". Use before launch when the app sends any email, or when signup or reset emails go missing or land in spam.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: devops-engineer
  level: intermediate
---

# Set up email sending

> **In plain English:** Your app sends letters by itself: "confirm your email", "reset your password", "here's your receipt". Gmail and Outlook are strict mail rooms. A letter without the right stamps (SPF, DKIM, DMARC) goes to the junk pile or gets sent back. This skill puts the stamps on, keeps your important letters apart from your marketing, and watches your reputation so mail keeps arriving.
>
> **Use it when:** your app is about to send its first real email, or an important email went missing.
> **You get:** a sending plan (service, address, which mail goes where), the DNS records, a tested result showing `spf=pass dkim=pass dmarc=pass`, and a monthly check.
> **Usually takes:** about an hour, plus waiting for DNS.
> **Phase:** Ship

**Project rules win.** If the project's `CLAUDE.md` or docs name an email service, use it. Don't sign up for a service, add a package or change DNS on a domain that already sends mail without asking: it costs money and can stop mail that works today.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Workflow

Copy this checklist into the response and tick it off:

```
Email sending progress:
- [ ] 1. List every email the app sends, and sort it: must-arrive or marketing
- [ ] 2. Pick a sending service (ask before signing up)
- [ ] 3. Pick the From address on a sending subdomain
- [ ] 4. DNS: SPF, DKIM, DMARC (aligned), without breaking existing mail
- [ ] 5. Write the emails: plain text too, one clear action, no secrets
- [ ] 6. Bounces, complaints and unsubscribes handled
- [ ] 7. Abuse guard on forms that send email
- [ ] 8. Preview copies never email real people
- [ ] 9. Test and read the headers
- [ ] 10. Monthly reputation check
```

### 1. List and sort every email

Table: email, what triggers it, who gets it, must-arrive or marketing. **Must-arrive** (transactional): signup confirmation, password reset, magic link, receipt, security alert. **Marketing**: newsletters, "we miss you", product news.

Why sort: if people mark your newsletter as spam, mail providers punish the whole sender. Keep marketing on a **separate stream** (separate subdomain, or the service's separate "broadcast" stream) so a bad newsletter never blocks password resets.

### 2. Pick a sending service

Never send from your own server or a personal Gmail account: you'd be fixing reputation and blocklists yourself. Use a service built for app email. Common choices: Resend, Postmark, Amazon SES, SendGrid, Mailgun. Compare on: has separate transactional and marketing streams, gives bounce and complaint webhooks, has a free tier that covers launch, and works from the project's language. Check the service's current pricing and docs live; they change. **Ask before signing up or adding its package.**

The API key goes in the host's secret settings, never in code (`hide-my-keys`). Give it **send-only** permission if the service allows it, so a leaked key can't read your contacts or change settings.

### 3. The From address

- Send from a **subdomain** such as `mail.example.com` or `notify.example.com`, not the bare domain. Why: the bare domain's mail (your own inbox) keeps its own reputation, and you can't break its SPF record by accident.
- A real name and address: `Acme <hello@notify.example.com>`. Exactly **one** address in From (Gmail requires it).
- A `Reply-To` that someone reads. Microsoft asks for a From or Reply-To that can receive replies. `no-reply@` makes users mark mail as spam when they can't answer.

### 4. DNS records (with `connect-my-domain`)

The service's dashboard gives exact values. Add them, then wait for the service to show "verified".

| Record | What it proves | Rule |
|---|---|---|
| SPF (TXT, `v=spf1 include:... -all` or `~all`) | This service may send as you | One SPF record per name. Merge, don't add a second. |
| DKIM (TXT or CNAME at a selector) | The message wasn't changed or faked | 2048-bit key if offered (Gmail needs at least 1024). |
| DMARC (TXT at `_dmarc`) | What to do with mail that fails | Start `p=none; rua=mailto:...` and read the reports. Move to `quarantine`, then `reject`, once only your services appear. |
| Return-path / bounce domain (CNAME, if the service offers one) | Makes SPF **align** with your From domain | Without alignment, DMARC can fail even when SPF passes. |

**Alignment** means the domain in the From line matches the domain that passed SPF or DKIM. DMARC checks it; Gmail requires it for bulk senders.

What the big mailbox providers require today (checked live 2026-12-14; re-check each time):

| Provider | Everyone | Over 5,000 messages a day |
|---|---|---|
| Gmail | SPF **or** DKIM, valid forward and reverse DNS, TLS, spam rate under 0.3%, proper message format | SPF **and** DKIM, DMARC (at least `p=none`), From aligned with SPF or DKIM, one-click unsubscribe on marketing |
| Yahoo | SPF **or** DKIM, spam rate under 0.3%, valid forward and reverse DNS, proper message format | SPF **and** DKIM, DMARC (at least `p=none`) that passes, From aligned, one-click unsubscribe plus a visible link, unsubscribes honored **within 2 days** |
| Outlook.com / Hotmail | Good practice: working reply address, unsubscribe link, clean lists | SPF, DKIM and DMARC (at least `p=none`) must pass; since May 5 2025 failing mail is **rejected** with `550 5.7.515` |

A small app won't hit 5,000 a day, but set up all three anyway. It costs nothing, and mail without them lands in spam more often.

### 5. Write the emails

- Send an HTML **and** a plain-text version.
- One job per email, one clear button, and the same link written out as text.
- Subject says what it is ("Reset your Acme password"), no tricks.
- **No secrets in email**: never a password, never a full card number, never private data that isn't needed. Email gets forwarded and sits in inboxes for years.
- Reset and magic links: single use, short expiry, and they must not say whether an account exists. Security owns the rules (`check-my-login`); this skill makes sure the email carrying them arrives.
- Send from a background job, not inside the web request, so a slow mail service doesn't slow signup. Retry a few times on failure.

### 6. Bounces, complaints, unsubscribes

- Turn on the service's **bounce** and **complaint** webhooks (or check its suppression list). A hard bounce (address doesn't exist) or a spam complaint means never mail that address again. Why: repeated sends to dead addresses and people who complained ruin reputation fast.
- Marketing mail needs a visible unsubscribe link **and** one-click unsubscribe headers (`List-Unsubscribe` and `List-Unsubscribe-Post: List-Unsubscribe=One-Click`). Most services add these for broadcast streams; check that they do. Honour it quickly.
- Must-arrive mail (resets, receipts) doesn't need unsubscribe, but don't slip marketing into it.
- Sending to your whole list? Send in waves, not all at once, and link to a page that doesn't need the database. Thousands of people clicking in the same minute is a self-made flood.
- Only email people who signed up. Never buy or import lists, and never pre-tick a "send me news" box.
- **Confirm newsletter signups (double opt-in):** send a "click to confirm" email first. It keeps fake and mistyped addresses and bots off your list, and stops someone signing up a stranger (Yahoo recommends it).
- Honor unsubscribes within 2 days (Yahoo's rule for bulk senders) and don't make people log in to unsubscribe.
- Drop addresses that keep soft-bouncing or never open anything for many months; mailing people who ignore you hurts reputation too.
- Marketing mail must follow the US CAN-SPAM Act wherever you are: no fake sender or misleading subject, a way to opt out. (Legal limits in other countries belong to `legal-check`.)

### 7. Abuse guard

Any form that sends an email (signup, reset, invite, "share with a friend") can be used to spam strangers through your account, and the complaints land on you. **Never put user-typed text into an email you send to someone else without filtering it** ("invite a friend" with a custom message is a spammer's favorite). Add a per-address and per-IP limit (for example 3 resets per address per hour) and bot protection on the form. Security owns bot protection: `stop-bots-and-spam`.

### 8. Preview copies never email real people

In local and preview environments, send to a **catch-all test inbox** (the service's test mode, or a local mail catcher), never to real users. Why: a preview with a copy of real data can email your whole user list. Set this per environment in `set-up-environments`.

### 9. Test and read the headers

Send each email to a Gmail and an Outlook address you own. In Gmail, "Show original" shows `SPF: PASS`, `DKIM: PASS`, `DMARC: PASS`. Record the actual results. Check it's in the inbox, not spam or Promotions for must-arrive mail. Click every link.

### 10. Monthly reputation check

Add to `checkup`:
- Google Postmaster Tools for the sending domain: spam rate under 0.1% is healthy; never let it reach 0.3%.
- Bounce rate and complaint rate in the service's dashboard.
- DMARC reports: only your own services sending as you? Ready to tighten `p=`?
- Yahoo's Complaint Feedback Loop (free, needs DKIM) if you send marketing mail: it sends you a copy of each "report spam" so you can remove those people.
- An alarm in `set-up-alarms` if must-arrive sends fail, or if signup confirmations drop to zero for an hour when they usually don't.

## Output

The email list with streams, the chosen service and From address, the DNS records and their verified status, test results per provider (real header values), the abuse limits, and the monthly checks added to `checkup`. Say plainly anything not yet tested.

## Common mistakes

- Two SPF records on the same name: both fail.
- Newsletters and password resets on the same stream: one bad campaign blocks logins.
- Preview environment emailing real customers.
- `no-reply@` with no way to answer, so people hit "spam" instead.
- No limit on the reset form, so attackers use it to spam people from your domain.
- Moving DMARC to `reject` before reading reports, which blocks your own invoices tool or support desk.

## Stays human

Signing up for and paying for a sending service, DNS changes on a domain that already sends mail, and any decision to email a list. Claude writes the plan, records and templates and checks the results.

## Next step

- `connect-my-domain` if the domain isn't set up yet.
- `check-my-login` to check the reset and magic-link rules.
- `set-up-alarms` for failed-send alarms. `checkup` runs the monthly reputation check.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
