---
name: hide-my-keys
description: 'Put API keys and passwords where they belong. Say "where do I put my API key", "is it ok to put this key here". Use when adding any third-party service, before the first push, or when moving to a new host.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: appsec-engineer
  level: basic
---

# Hide my keys

> **In plain English:** Keys are like the keys to your house: you don't tape them to the front door. This skill puts every key in a locked drawer (a git-ignored file or your host's settings), makes sure the browser only ever gets the few keys that are meant to be public, and checks nothing is already lying around in the code.
>
> **Use it when:** you add a service that gives you a key, before your first push, or before going live.
> **You get:** a key map (every key, where it lives, public or secret), a clean `.env.example`, and a list of any keys found in the code.
> **Usually takes:** 15 to 30 minutes.
> **Phase:** Build (Lock 1: stop it before it's written)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Don't add a package, service or paid tool without asking. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Why this matters

Bots scan public GitHub for keys around the clock, and a leaked cloud or AI key can be used against you within minutes. A key in the browser is public no matter how the code looks, because anyone can open DevTools. Most leaks in small apps are not clever hacks; they are a key pasted into a file that got pushed.

## Workflow

Copy this checklist into the response and tick it off:

```
Hide my keys progress:
- [ ] 1. List every key the app uses
- [ ] 2. Mark each one public or secret
- [ ] 3. Put each one in the right place
- [ ] 4. Make sure git can't see the real values
- [ ] 5. Search the code and history for keys already there
- [ ] 6. Write the key map
```

### 1. List every key

Look in `.env*` files, config files, the host's settings and the code itself. A key is anything that proves "it's me" to a machine: API keys, database URLs with passwords, webhook signing secrets, JWT secrets, OAuth client secrets, private keys, tokens.

### 2. Public or secret

| Kind | Example | Can the browser see it? |
|---|---|---|
| Meant to be public | Supabase publishable (old name: anon) key, Stripe publishable key `pk_`, a Maps key locked to your domain | Yes, but only if the server-side rules (like row-level security) are on |
| Secret | Supabase secret (old name: service_role) key, Stripe `sk_`, any AI provider key, database URL, webhook secret, JWT secret | **Never** |

The rule of thumb: if the key can read or change everyone's data, or costs you money per use, it's secret. Framework prefixes decide what ships to the browser: `NEXT_PUBLIC_`, `VITE_`, `PUBLIC_`, `EXPO_PUBLIC_`. A secret with one of those prefixes is a leak, full stop. Move the call that needs it to the server (an API route, server action or edge function).

### 3. The right place

| Where it runs | Where the key goes |
|---|---|
| Your computer | `.env.local` (or `.env`), listed in `.gitignore` |
| Live app and previews | The host's environment variable settings (Vercel, Netlify, Railway, and so on), separate values for preview and live |
| Many keys, a team, or government work | A secret manager (Doppler, 1Password, Infisical, AWS or Azure or Google secret manager). Ask before adding one. |

Rules for every key:
- **One key per app and per environment.** Test and live never share a key, so a leak in test can't touch real data. (`set-up-environments` decides where each environment's settings live.)
- **Smallest power that works.** Use restricted or read-only keys when the provider offers them; lock Maps-style keys to your domain.
- **No human copies.** Not in chat, docs, tickets, screenshots or Slack. If a person ever needed to see a secret, rotate it after.
- **Never in logs.** Don't log request headers or whole config objects.
- **Name it by its job, and make test and live look different:** `PAYMENTS_SECRET_KEY`, value starting `test_` or `live_`. Mix-ups then show at a glance.
- **Practise changing one,** at least twice a year. A key nobody dares to change is a key you can't change on the day it leaks.
- **Code reads keys from the environment** (`process.env.X`), never a literal string.

**Helping them put a key in the file.** Claude can't open this file on purpose: the guard blocks it so keys never show up in the chat. So the person does it, and you make it easy:
1. Say which file, which site, which project, which key by name, and test or live.
2. Give the line to add with nothing after the `=`: `STRIPE_WEBHOOK_SECRET=`. They paste the value after it and save the file.
3. If you give them a command to run instead, say in one line what it does before they run it.
4. Then check it worked without showing the value: restart the app and look for the error going away, or have the code report only "set" or "missing".

### 4. Make git blind to real values

- `.gitignore` has `.env`, `.env.*` and `!.env.example`.
- `.env.example` lists every name with an empty or fake value, plus one comment saying where to get it. New teammates (or future you) copy it to `.env.local`.
- Tell Claude Code not to read the real file: add to the project's `.claude/settings.json` `"permissions": { "deny": ["Read(./.env)", "Read(./.env.*)"] }` and keep `.env.example` readable. The DevCrew guard hook also blocks this; the setting is a second lock that works without the plugin.

### 5. Search for keys already there

Search the working files and the whole git history, not just today's code. Best: `gitleaks git -v` (history) and `gitleaks dir -v` (files), if installed; ask before installing. Without it, search for common shapes: `sk_live_`, `sk-`, `AKIA`, `ghp_`, `github_pat_`, `xox`, `-----BEGIN`, `service_role`, `eyJ` (JWTs), `postgres://` with a password.

Found a real key in code or history? Treat it as leaked: go to `fix-a-leaked-key` now. Deleting the line is not enough; the old commit still has it.

### 6. Key map

Fill `references/key-map-template.md`: name, what it unlocks, public or secret, where it lives per environment, who can rotate it, last rotated. Names only, never values.

## Common mistakes

- **A secret with a `NEXT_PUBLIC_` (or `VITE_`) prefix** "so the fetch works". Move the fetch to the server.
- **Trusting the publishable key without row-level security.** Public keys are only safe when the database rules are on (`add-a-table`, `plan-permissions`).
- **Deleting a pushed key instead of rotating it.**
- **Same key in test and live.**
- **`.env.example` with real values in it.**
- **Pasting a key into the chat with Claude.** Put it in the file yourself.
- **Pasting a log into a bug report.** It's the most common way keys get out. Read it first and cut anything long and random-looking.

## Stays human

- Typing the real values into `.env.local` and the host's settings.
- Choosing and paying for a secret manager.

## Next step

- A key was found in code or history → `fix-a-leaked-key`.
- Block keys automatically before they reach git → `lock-it-down`.
- Who can do what with the data → `plan-permissions`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
