---
name: set-up-email-sending
description: 'Get your app''s emails into the inbox. Say "emails go to spam", "password reset email never arrived". Use before launch when the app sends any email, or when signup or reset emails go missing or land in spam. Start this skill first when a request matches.'
---

# Set up email sending

Project rules win, including a named email service. In `../ask-the-crew/references/`, first read `plain-talk.md` and project state.

Ask before adding packages. The person does these, not you: signups, payments, DNS changes on a domain already sending mail (can break it), deciding to email a list.

Copy the steps as a checklist and tick them off.

1. List every email: trigger, recipient, must-arrive (confirmation, login, receipt, alert) or marketing. Split streams or subdomains so spam reports never block resets.
2. Service: e.g. Resend, Postmark or SES; never your own server or personal Gmail. Compare streams, bounce/complaint webhooks, live pricing. Send-only key in host secrets (`hide-my-keys`).
3. From: one exact address on a subdomain (`notify.example.com`) to protect the main domain. Reply-To someone reads, not `no-reply@`.
4. DNS (`connect-my-domain`): the service's exact values; wait for "verified". All three at any volume (required over 5,000/day).
   - SPF TXT: `v=spf1 include:... -all` or `~all`. One per name (two fail), so merge.
   - DKIM TXT/CNAME: 2048-bit if offered, minimum 1024. Return-path CNAME if offered.
   - DMARC at `_dmarc`: start `p=none; rua=mailto:...`. Once reports show only your services, use `quarantine`, then `reject`; sooner blocks your own tools. From must match the SPF or DKIM domain.
   - Rules (checked 2026-12-14; re-check live). Gmail/Yahoo: forward and reverse DNS, spam under 0.3%, TLS (Gmail). Outlook: good practice is a working reply address and, on marketing, an unsubscribe link; over 5,000/day, rejects SPF/DKIM/DMARC failures with `550 5.7.515`.
5. Write HTML and plain text, one button plus text link. No passwords, full card numbers or unneeded private data. Reset/magic links: single use, short expiry, never reveal if an account exists (`check-my-login`). Send from a queue with retries.
6. Bounces: webhooks or suppression list on. Never re-mail hard bounces or complainers; drop repeat soft bounces and long-inactive addresses.
   - Marketing: double opt-in only, no bought lists or pre-ticked boxes. Visible unsubscribe plus `List-Unsubscribe` and `List-Unsubscribe-Post` headers (check both); no login, honored within 2 days.
   - Marketing must follow US CAN-SPAM wherever you are: honest sender and subject, a way to opt out. Other laws: `legal-check`.
   - Must-arrive: no unsubscribe needed, no marketing. Whole list: send in waves, link to a database-free page.
7. Abuse: limit email forms per address (e.g. 3 resets/hour) and, separately, per IP; add `stop-bots-and-spam`. Never send others unfiltered user text.
8. Local/preview: catch-all test inbox, never real users (`set-up-environments`).
9. Test each email and link in Gmail and Outlook. Record SPF/DKIM/DMARC results (Gmail "Show original"). Must-arrive must reach the inbox, not Promotions.
10. Monthly (`checkup`): Postmaster Tools spam under 0.1%; bounces, complaints, DMARC reports; Yahoo feedback loop (marketing). `set-up-alarms`: must-arrive failures or an unusual hour without confirmations.

Report: emails, streams, service, From, DNS records and status, header results per provider, limits, monthly checks, untested.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
