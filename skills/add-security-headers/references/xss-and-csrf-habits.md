# Code habits that headers can't fix

Headers are the safety net. These habits stop the attack in the first place. Syntax checked on MDN, 2026-12-14.

## XSS: stop your page running someone else's script

- Put user text on the page with `textContent` / `innerText`, not `innerHTML`. React and other frameworks already do this; their escape hatches (`dangerouslySetInnerHTML`, `v-html`, `{@html}`) undo it.
- Danger spots ("sinks") that turn text into code: `innerHTML`, `outerHTML`, `document.write`, `DOMParser.parseFromString`, `new Blob` used as a page, SVG files from users, `eval`, `new Function`, and `setTimeout("code as a string")`. If user text must go there, run it through a sanitizer such as DOMPurify (ask before adding the package).
- Links: never let users set an `href` that starts with `javascript:`. Allow only `https:`, `http:` and `mailto:`.
- Escaping `< > & " '` makes text safe inside normal HTML, but not inside a `<script>`, a `style`, or a URL. Don't put user text in those at all.
- Don't let users upload CSS. A line like `background: url(...)` can leak data to their server.
- Third-party scripts: load them with `integrity="sha384-..." crossorigin="anonymous"` (Subresource Integrity) so a hacked CDN copy is refused.
- Risky widgets or user content can go in an `<iframe sandbox>`, which strips its powers by default.

## CSRF: stop other sites acting as your logged-in user

- GET requests must never change anything (no "delete" links). Changes go through POST, PUT, PATCH or DELETE.
- `SameSite=Lax` or `Strict` cookies block most of it (see step 3).
- For cookie-based logins, also check the `Origin` header on every change request matches your site, or use a CSRF token. Most frameworks and auth libraries have this built in: turn it on app-wide, don't add it route by route.
- APIs that use a bearer token in a header (not a cookie) aren't open to CSRF in the same way.
