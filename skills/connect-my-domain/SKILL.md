---
name: connect-my-domain
description: 'Point your domain at the app with HTTPS. Say "connect my domain", "custom domain", "site says not secure". Use when buying, connecting or moving a domain, or when the site shows a certificate error.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: devops-engineer
  level: beginner
---

# Connect my domain

> **In plain English:** A domain is the sign over your shop door. DNS is the phone book that tells every browser which building the sign belongs to. This skill writes the phone book entries, gets the padlock (HTTPS) working, and makes sure your email keeps arriving.
>
> **Use it when:** connecting a domain for the first time, moving hosts, or fixing "not secure" warnings.
> **You get:** a DNS plan (every record, what it's for), the steps for your host and registrar, and a check that it all works.
> **Usually takes:** 15 to 30 minutes of work, then up to a few hours for changes to spread.
> **Phase:** Ship

**Project rules win.** If the project's `CLAUDE.md` or docs name a host, registrar or DNS provider, use those. Don't buy a domain, change nameservers or add a paid service without asking: these touch money and can take the site or email offline.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Start here: what you already have

Before touching anything, list what is live today. Changing DNS blind is how people lose their email.

1. Where the domain is **registered** (who you pay yearly) and where its **DNS is hosted** (who answers lookups; often the same company, not always). Find out with a lookup of the nameservers (`dig NS example.com +short`).
2. Every record that exists now (export it, or screenshot the DNS page). Pay special attention to **MX** (email), **TXT** (verification, SPF, DKIM, DMARC) and anything for other services.
3. Which host serves the app (Vercel, Netlify, Cloudflare Pages, Render...) and what that host's domain page asks for. Read the host's own current docs for the exact values: they change, and the host's dashboard shows the right ones for your project.

## Workflow

Copy this checklist into the response and tick it off:

```
Domain progress:
- [ ] 1. Inventory: registrar, DNS host, existing records (keep MX/TXT)
- [ ] 2. Pick one main address (www or bare) and redirect the other
- [ ] 3. Lower TTL ahead of a move (if moving)
- [ ] 4. Add the records the host asks for
- [ ] 5. HTTPS issued and auto-renewing
- [ ] 6. Email records checked (MX, SPF, DKIM, DMARC)
- [ ] 7. Safety: auto-renew, privacy, registrar lock, 2-step login
- [ ] 8. Verify from outside, then raise TTL back
```

### 1. Inventory

Write a small table: record type, name, value, what it's for, keep or change. Anything you can't explain stays as it is until you can.

### 2. One main address

Choose either `www.example.com` or `example.com` as the real one and permanently redirect (301 or 308) the other to it. Why: two live versions split search ranking and can behave differently. One reason to prefer serving the app on `www` and redirecting the bare domain: cookies set on the bare domain can leak to every subdomain. Most hosts set up the redirect with one click.

### 3. Lower the TTL first (only when moving)

TTL is how long the world caches a record. A day before switching hosts, lower the records you will change to 300 seconds (5 minutes). Then a mistake can be undone in minutes, not a day.

### 4. Add the records

Typical shapes (always use the values the host shows):

| What | Record | Notes |
|---|---|---|
| Bare domain (`example.com`) | A (IPv4), sometimes AAAA (IPv6), or the host's ALIAS/ANAME/flattened CNAME | A plain CNAME isn't allowed on the bare domain at most DNS hosts |
| `www` | CNAME to the host's target | |
| Domain verification | TXT | Leave it in place afterward; some hosts re-check |

Two ways to connect: (a) keep your DNS where it is and add records, or (b) move the nameservers to the host. (a) is safer when the domain also runs email or other services. (b) is simpler when the domain only serves this app, but **copy every existing record first**, or email stops.

### 5. HTTPS

Modern hosts issue and renew the certificate for you once DNS points at them. Check:
- The padlock works on both `www` and the bare domain, and `http://` redirects to `https://`.
- Renewal is **automatic**. Certificate lifetimes are shrinking across the industry (Let's Encrypt: 90 days today, 64 days from February 2027, 45 days from February 2028). Anything renewed by hand will break. If you run your own server, use an ACME client with ARI (renewal hints) turned on, never a fixed "renew every 60 days" timer.
- If the domain has a **CAA** record, it must allow your host's certificate provider, or issuing fails silently.
- An alarm for certificate expiry exists (see `set-up-alarms`, or `checkup` lists it as an expiring thing).

### 6. Email records

Even if you never send email yourself, your login and password-reset emails come "from" your domain.

- **MX**: where mail *to* the domain goes. Never delete or change it unless you are moving email.
- **SPF** (a TXT starting `v=spf1`): which services may send *as* you. Only **one** SPF record per domain; merge services into it (`include:` each). More than 10 lookups breaks it.
- **DKIM** (TXT or CNAME at a selector the email service gives you): a signature that proves mail wasn't faked.
- **DMARC** (TXT at `_dmarc`): what receivers should do with mail that fails the checks. Start with `p=none` plus a report address, watch the reports, then tighten to `quarantine`. Gmail, Yahoo and Outlook require SPF, DKIM and DMARC from bulk senders (checked live 2026-12-14; details in `set-up-email-sending`); small senders still land in spam without them.
- A domain that sends **no** mail should say so: `v=spf1 -all` and a DMARC of `p=reject`, so nobody can fake it.

### 7. Safety switches (each with its why)

- **Auto-renew on, with a card that won't expire.** You lease a domain, you never own it. A lapsed domain can be bought by someone else, who then gets your traffic and your password-reset emails.
- **Registrar lock (transfer lock) on.** Stops someone moving the domain away from you.
- **Two-step login on the registrar and DNS accounts.** Whoever controls DNS can point your site anywhere and read your email. Security owns account locks: see `lock-my-accounts`.
- **WHOIS privacy on**, so your home address and phone aren't public.
- **DNSSEC** if the DNS host offers it with one click (it signs records so they can't be forged). Skip if it needs manual key handling: a mistake takes the domain offline.

### 8. Verify from outside

- `dig example.com +short` and `dig www.example.com +short` show the host's values (or use an online DNS checker that queries from many countries).
- The site loads over HTTPS on both names, and the non-main one redirects.
- Send a test email to and from the domain; check the received message's headers say `spf=pass`, `dkim=pass`, `dmarc=pass`.
- Once stable for a day, raise TTL back (3600 is fine).

## Output

A filled-in DNS table (record, value, purpose, status), the list of steps taken, check results, and the safety switches' status. Note what still waits on propagation.

## Common mistakes

- Moving nameservers without copying MX and TXT records: email silently stops.
- Two SPF records: both are ignored, mail goes to spam.
- Changing records with a 24-hour TTL and then waiting a day to undo a typo.
- Forgetting the bare domain (or www), so half the visitors get an error.
- Closing a service before removing the record that points to it. For as long as the record stays, a stranger can claim that spot and speak as your site. **Remove the record first, then the service.**
- Domain, DNS, app and status page all at one company. If that company goes down, you can't even move the address. Keep at least the registrar or DNS separate.
- Letting the domain expire because the card on file did.

## Stays human

Buying or transferring a domain, changing nameservers, and anything that touches email delivery for a domain already in use. Claude prepares the exact records and checks the result.

## Next step

- `set-up-email-sending` if the app sends signup, reset or receipt emails.
- `set-up-environments` to give preview and production their own addresses and settings.
- `set-up-alarms` for an uptime check and certificate-expiry alarm.
- `stop-bots-and-spam` or `add-security-headers` once the domain is live.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
