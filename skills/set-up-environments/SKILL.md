---
name: set-up-environments
description: 'Keep test and live copies apart. Say "staging", "preview", "dev vs prod", "it works locally". Use when starting a project that will have real users, or before the first launch.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: devops-engineer
  level: beginner
---

# Set up environments

> **In plain English:** A theater has a rehearsal room, a dress rehearsal on the real stage with empty seats, and opening night. Your app needs the same: your laptop (local), a preview copy for every change (preview), and the real thing (production). Each gets its own props: its own database and its own keys.
>
> **Use it when:** before real users arrive, or the moment a test touches real data.
> **You get:** an environment map, the settings list for each copy, and proof that preview can't reach production data.
> **Usually takes:** 30 to 90 minutes.
> **Phase:** Build, before Ship

**Project rules win.** If the project's `CLAUDE.md` or docs already name environments, hosts or a database provider, use those. Don't create paid databases, projects or accounts without asking.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## The practical three (for a solo or duo team)

Big companies run dev, staging and production. For one or two people, this is enough:

| Environment | Who sees it | Database | Keys and settings |
|---|---|---|---|
| **Local** | You | A local or free dev database, or a dev branch of the hosted one | Test keys only (payment test mode, sandbox email) |
| **Preview** (one per pull request) | You, testers, reviewers | A shared preview database, or a database branch per PR if the provider offers it | Test keys only. Never production keys |
| **Production** | Real users | The real database, with backups | Live keys, set only here |

Add a separate always-on **staging** copy only when you need a long-lived place for others to test, or a launch is big enough to rehearse on production-shaped data.

## Rules (each with its why)

1. **Production data never leaves production.** A preview copy with real customer data is a leak waiting to happen, and a test that sends real emails or charges real cards is worse. Fill preview with made-up data.
2. **Every environment is built from the same code and the same steps.** If staging was set up by hand and production by a different hand, they drift: small fixes on one side pile up until a release works in one and breaks in the other. Write the setup down as files in the repo.
3. **Settings are code too.** Google found that settings changes caused about as many of its outages as code changes. Keep settings that rarely change in the repo (reviewed, tested, deployed like code). Keep only things that change often, like feature flags, outside it.
4. **Secrets are never in the repo.** Keys go in the host's environment settings, set per environment. How keys are stored, rotated and who can read them belongs to Security: follow `hide-my-keys`.
5. **Production keys exist only in production.** Preview and local get test keys. If a preview build can sign in to the live payment account, one bad pull request can cost real money.
6. **Things are disposable.** You should be able to throw away a preview copy and get it back in minutes. If you're scared to delete something, that's a sign it isn't written down.
7. **All differences live in one small settings list per copy.** No setting may turn preview into a different kind of app ("skip login in preview"), because then you're testing something nobody will use.
8. **Check the settings when the app starts:** present, and sensible. A live copy with a test payment key, or the other way round, should refuse to start and say why.

## Workflow

```
Environments progress:
- [ ] 1. Map what exists today
- [ ] 2. Decide the environments (usually the practical three)
- [ ] 3. One database per environment (or branches)
- [ ] 4. Settings list per environment
- [ ] 5. Keys set per environment (Security owns storage)
- [ ] 6. Preview gets seed data, never a production copy
- [ ] 7. Check isolation
- [ ] 8. Record it in the project state
```

### 1. Map what exists

Where does the app run, which database does each copy talk to, where do settings come from (`.env` files, host dashboard, both)? Many projects discover here that "preview" points at the production database.

**Only one database so far?** It's almost always the test one: it holds made-up data. Say so plainly: "The database you have now is your test one. What's missing is a separate one for real customers." Then ask **when**, because free databases can pause when nobody uses them for a while: now, or just before launch (my pick, unless launch is close).

### 2-3. Environments and databases

Use the host's built-in preview deployments (Vercel, Netlify, Render and others make one per pull request). For the database, prefer the provider's branching if it has it (a copy of the *structure* per PR, empty or seeded), or one shared preview database. Migrations run on preview before production (`ship-it` checks this).

### 4. Settings list

One table, one row per setting: name, what it's for, local value source, preview value, production value, secret yes/no. Example rows: database URL, site URL (used in emails and redirects; must differ per environment), payment key (test vs live), email sending key (sandbox vs live), analytics on/off, feature flags. Add an `.env.example` with names and fake values so a new laptop can start.

### 5. Keys per environment

Set them in the host's environment settings for exactly the environment that needs them (most hosts let you scope a variable to Production, Preview or Development). Mark secrets as sensitive so they can't be read back in the dashboard. Details: `hide-my-keys`.

On Vercel (checked live in Vercel's docs, 2026-12-14):
- A preview variable can be pinned to one Git branch: `vercel env add DATABASE_URL --environment preview --git-branch my-branch`. Handy for a branch that needs its own test database.
- Pro and Enterprise can add a **custom environment** such as `staging` with its own branch, domain and variables (`vercel deploy --environment=staging`). On the free Hobby plan, use a long-lived `staging` **preview branch** with branch-specific variables instead; it works on every plan.
- `VERCEL_TARGET_ENV` tells the code which environment it's running in (production, preview, development or the custom name). Use it to switch to test mode; never guess from the URL.
- Compare what each environment has with `vercel env list --environment preview` (and `production`); a missing variable is a common cause of "works in preview, breaks live".

### 6. Seed data

Preview starts with made-up users and records from a seed script. If someone asks to "just copy production into staging", stop: that's a privacy and security decision for a human, and it needs scrubbing first (`collect-less-data`).

**Make the new one match.** Same tables, same rules, same safety settings. Compare the two and list any difference, including settings the host turned on by itself in one of them. Never run test files against the live one.

### 7. Check isolation

**Always run this proof yourself. Don't wait to be asked:**
1. Count the records in both databases (for example bookings: test 11, live 0).
2. Make one test record through the app.
3. Count again. Test went up by one, live didn't change (test 12, live 0). Delete the test record.
4. Say what this doesn't prove yet: "I'll count again once the site is online, because the online copy has its own settings."

- Open a preview deployment and confirm (in its logs or a debug page that shows no secrets) which database host it uses.
- Try a test payment and a test email from preview: they must land in test mode and the sandbox inbox.
- Confirm production keys don't appear in preview or local settings.
- Confirm search engines don't index preview (most hosts add `noindex` or protect previews; check).
- Decide whether previews need a password (the host's deployment protection). Public previews of unreleased work are a common leak.

### 8. Record it

Write the environment map and settings table into the project state so the next person (or future you) knows what runs where.

## Output

The environment map, the settings table, the isolation check results, and a list of anything that still points the wrong way.

## Common mistakes

- Preview builds using the production database because the variable was set for "all environments".
- The site URL left as production in preview, so password-reset emails from preview link to the live site.
- A staging copy set up by hand once and never again, slowly drifting from production.
- Testing with a copy of real customer data.

## Stays human

Copying any real data out of production, creating paid resources, and deciding who can see preview copies.

## Next step

- `deploy-automatically` so every merge goes through preview to production the same way.
- `hide-my-keys` for how the keys themselves are stored.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
