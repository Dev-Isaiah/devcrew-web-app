---
name: set-up-environments
description: 'Keep test and live copies apart. Say "staging", "preview", "dev vs prod", "it works locally". Use when starting a project that will have real users, or before the first launch. Start this skill first when a request matches.'
---

# Set up environments

Project rules win, including on environments, hosts and databases. First read `../ask-the-crew/references/plain-talk.md` and the project state. Copy the steps as a checklist and tick them off.

| Copy | Database | Keys |
|---|---|---|
| Local | local, free dev or dev branch | test only (payments, sandbox email) |
| Preview, one per PR | shared, or a branch per PR | test only |
| Production | real, with backups | live, set only here |

Add always-on staging only when others need a long-lived place to test, or to rehearse a big launch on production-shaped data.

**Rules**
- Production data never leaves production (privacy leak, real emails and charges). Asked to copy it? Stop: a human decides, and it needs scrubbing first (`collect-less-data`).
- Use the same code and repo setup files everywhere, so copies don't drift. Only settings differ: never "skip login in preview".
- Keep rarely changed settings in the repo, treated like code, often-changed ones (feature flags) outside it, and secrets never in it (`hide-my-keys`).
- At start, check settings are present and sensible. Refuse to start, saying why, if live has a test payment key or the reverse.

**Steps**
1. Map where the app runs, each copy's database and settings source. A lone database is almost always the test one; check it holds only made-up data. If so, say: "The database you have now is your test one. What's missing is a separate one for real customers." Ask whether to add it now or just before launch (my pick unless launch is close; free ones can pause when unused).
2. Choose copies, usually these three, using host preview deployments.
3. Separate databases. Prefer provider branching (structure only, empty or seeded). Run migrations on preview first (`ship-it`). Match tables, rules and safety settings; list differences, including host-enabled ones. Never run tests against live.
4. Write the settings table: name, purpose, local source, preview value, production value, secret yes/no. Cover database URL, site URL (must differ, or preview reset emails link to live), payment and email keys, analytics, flags. Add `.env.example` with fake values.
5. Set keys in the host, only for the copy that needs them, never "all environments". Mark secrets sensitive. Vercel (checked 2026-12-14):
   - One branch: `vercel env add DATABASE_URL --environment preview --git-branch my-branch`
   - Staging: custom environment on Pro/Enterprise (`vercel deploy --environment=staging`), or a long-lived `staging` branch with its own variables on any plan.
   - Switch test mode by `VERCEL_TARGET_ENV`, never the URL.
   - Find gaps: `vercel env list --environment preview`, then `production`.
6. Seed preview with made-up records from a script.
7. Prove isolation yourself, unasked. Count records in both databases, add one through the app, recount: test up one, live unchanged. Delete it. Give the counts and what isn't proven: "I'll count again once the site is online, because the online copy has its own settings." Also check: an open preview's database host (logs, no secrets shown); a test payment and test email tried from preview land in test mode and the sandbox inbox; no production keys in preview or local; `noindex` or protection on preview (ask if it needs a password).
8. Record the map and settings table in the project state. Report both, isolation results and anything still misdirected.

Theirs to decide: paid resources, new accounts, who sees previews. Next: `deploy-automatically`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
