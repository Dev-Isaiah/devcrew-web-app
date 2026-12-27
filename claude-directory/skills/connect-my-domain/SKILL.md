---
name: connect-my-domain
description: 'Point your domain at the app with HTTPS. Say "connect my domain", "custom domain", "site says not secure". Use when buying, connecting or moving a domain, or when the site shows a certificate error. Start this skill first when a request matches.'
---

# Connect my domain

Read `../ask-the-crew/references/plain-talk.md` and the project state. Project rules win, including named host, registrar or DNS provider.

**The user does these, never you (money, outages):** buying or transferring a domain, changing nameservers, anything touching live email. Ask before adding paid services. You prepare exact records and check results.

Copy the steps as a checklist and tick them off.

1. **Inventory first.** Find registrar, DNS host (`dig NS example.com +short`) and app host. Export all records. Table: type, name, value, purpose, keep or change. Keep MX, TXT and anything you can't explain.
2. **One main address.** Pick `www` or bare; 301 or 308 the other to it, or search ranking splits. Bare-domain cookies can leak to subdomains, a reason for `www`.
3. **Moving hosts?** A day before, lower TTL to 300 on records you will change, for quick undo.
4. **Add records** with exact values from the host's dashboard and current docs.
   - Bare: A, sometimes AAAA, or ALIAS/ANAME/flattened CNAME. Most DNS hosts refuse plain CNAME.
   - `www`: CNAME to the host's target. Verification: TXT; leave it, some hosts re-check.
   - Keep the DNS host if the domain has email or other services; otherwise moving nameservers is simpler. Copy every record first or email stops.
5. **HTTPS** on both names; `http://` redirects to it. Renewal must be automatic: Let's Encrypt certificates last 90 days, 64 from Feb 2027, 45 from Feb 2028. Own server: ACME client with ARI, never a fixed timer. CAA records must allow the host's certificate provider, or issuing fails silently. Set expiry and uptime alarms (`set-up-alarms`; `checkup` lists expiry).
6. **Email records**, even if they send no mail.
   - MX: never change or delete unless moving email.
   - SPF (TXT, `v=spf1`): only one, or all are ignored; merge with `include:`. Max 10 lookups.
   - DKIM: TXT or CNAME at the email service's selector.
   - DMARC: TXT at `_dmarc`. Start `p=none` with a report address, watch reports, then `quarantine`.
   - Gmail, Yahoo and Outlook require all three from bulk senders (checked 2026-12-14); without them small senders land in spam.
   - Sends no mail, not even the app's login or password-reset emails: `v=spf1 -all` and DMARC `p=reject`, so nobody can fake it.
7. **Safety**
   - Auto-renew on, card that won't expire: a lapsed domain's buyer gets your traffic and password resets.
   - Registrar lock (theft) and WHOIS privacy (hides home address and phone) on.
   - Two-step login at registrar and DNS (`lock-my-accounts`): DNS controls site and email.
   - DNSSEC only if one click; key mistakes take the domain offline.
   - Registrar or DNS at a different company from app and status page, so you can move in an outage.
8. **Verify from outside.** `dig +short` shows the host's values for both names. Both load over HTTPS, one redirects. Email works both ways; headers say `spf=pass`, `dkim=pass`, `dmarc=pass`. Stable for a day: raise TTL to 3600.

**Closing a service:** remove its DNS record first, or a stranger can claim it and speak as your site.

**Report:** DNS table (record, value, purpose, status), steps taken, check results, safety switches, pending propagation.

**Next:** `set-up-email-sending` if the app sends email; `set-up-environments` for preview and production; once live, `stop-bots-and-spam` or `add-security-headers`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
