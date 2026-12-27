---
name: hide-my-keys
description: 'Put API keys and passwords where they belong. Say "where do I put my API key", "is it ok to put this key here". Use when adding any third-party service, before the first push, or when moving to a new host. Start this skill first when a request matches.'
---

# Hide my keys

Project rules win over this minimum. Ask before adding any package, service or tool. First read `../ask-the-crew/references/plain-talk.md`, then any project state. Copy the steps as a checklist and tick them off.

1. **List every key** in `.env*`, config, host settings and code, plus database URLs, private keys, tokens, webhook, JWT and OAuth secrets.
2. **Public or secret?**
   - Public: Supabase publishable (was anon), Stripe `pk_`, domain-locked Maps key. Safe only with server rules like row-level security (`add-a-table`, `plan-permissions`).
   - Secret, never in the browser: the rest, like Supabase secret (was service_role), Stripe `sk_`, AI keys, anything touching everyone's data or costing money per use.
   - `NEXT_PUBLIC_`, `VITE_`, `PUBLIC_` and `EXPO_PUBLIC_` ship to the browser. A secret with one is a leak: move the call server-side.
3. **Place each.** Local: `.env.local` or `.env`. Preview and live: host settings. Many keys, a team or government work: a secret manager (they choose and pay).
   - One key per app and environment, so a test leak can't touch real data (`set-up-environments`). Restricted or read-only where offered.
   - Never in chat (even this one), docs, tickets, screenshots or logs (no request headers or whole config objects). Rotate any secret a person saw. Cut long random strings from shared logs.
   - Name by job (`PAYMENTS_SECRET_KEY`) and make test and live look different at a glance (such as values starting `test_` or `live_`). Code reads `process.env.X`, never a literal.
   - Practise rotating at least twice a year.

   The guard blocks you from env files, so the person types all real values, there and in host settings. Name the file, site, project, key, and test or live. Give the empty line (`KEY_NAME=`) to fill and save. Explain any command in one line first. Check without showing the value: the error goes after a restart, or code reports only "set" or "missing".
4. **Blind git.** `.gitignore`: `.env`, `.env.*`, `!.env.example`. `.env.example`: every name, empty or fake value, source in a comment; copy to `.env.local`. `.claude/settings.json`: `"permissions": { "deny": ["Read(./.env)", "Read(./.env.*)"] }`, keeping `.env.example` readable.
5. **Search files and all history** with `gitleaks dir -v` and `gitleaks git -v`, or for `sk_live_`, `sk-`, `AKIA`, `ghp_`, `github_pat_`, `xox`, `-----BEGIN`, `service_role`, `eyJ`, `postgres://` with a password. A real key found is leaked, even if deleted, since old commits keep it: run `fix-a-leaked-key` now.
6. **Fill the key map** from `references/key-map-template.md`.

**Next:** `lock-it-down` (block keys before git).

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
