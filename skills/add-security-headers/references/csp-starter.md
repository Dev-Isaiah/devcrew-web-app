# CSP starter

Send as `Content-Security-Policy-Report-Only` first. One line in the real header; split here for reading.

## Strict (framework can add a nonce to each script)

```
default-src 'self';
script-src 'nonce-{RANDOM}' 'strict-dynamic';
style-src 'self' 'unsafe-inline';
img-src 'self' data: https:;
font-src 'self';
connect-src 'self' https://YOUR-API https://YOUR-PROJECT.supabase.co;
frame-ancestors 'none';
base-uri 'none';
object-src 'none';
form-action 'self';
upgrade-insecure-requests;
```

The nonce must be new and random on every response (for example `crypto.randomUUID()`). Never reuse one. Put it only on scripts your own template writes, never "add the nonce to every script tag", or an injected script gets one too.

Pages with a nonce must not be stored by a shared cache (CDN): send `Cache-Control: private` on them. Otherwise many visitors get the same nonce and an attacker can learn it. (MDN, checked 2026-12-14.)

## Strict with hashes (static or cached pages)

If the page is static HTML or served from a CDN cache, it can't get a fresh nonce. Use a hash of each script instead: `script-src 'sha256-...' 'strict-dynamic'`, plus `integrity="sha256-..."` on external scripts. The hash must be recalculated every time the script changes (build tools can do this).

`'strict-dynamic'` lets a trusted script load the scripts it needs (handy for analytics and payment widgets), but those child scripts are trusted blindly, so it is slightly weaker.

## Reports

```
Reporting-Endpoints: csp-endpoint="https://YOUR-SITE/csp-reports"
Content-Security-Policy-Report-Only: ...; report-to csp-endpoint; report-uri https://YOUR-SITE/csp-reports
```

`report-to` is the modern way; `report-uri` is deprecated but still send both until every browser supports `report-to`. Report-only can't be set in a `<meta>` tag, only as a real header.

## Allowlist (no nonce support)

```
default-src 'self';
script-src 'self' https://js.stripe.com;
frame-src https://js.stripe.com https://hooks.stripe.com;
connect-src 'self' https://api.stripe.com https://YOUR-PROJECT.supabase.co;
img-src 'self' data: https:;
frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self';
```

Add each real third party from its own docs (Stripe, analytics, chat widgets publish their CSP needs). `style-src 'unsafe-inline'` is a common compromise; `script-src 'unsafe-inline'` defeats the point. Never add `'unsafe-eval'` either. Avoid wildcard hosts (`*.cdn.com`): any file anyone puts on that host is then allowed.

Quote keywords with single quotes: `'self'`, `'none'`. Double quotes or no quotes silently don't work. (Some published examples print `"self"`; that's a typo.)
