---
name: deploy-automatically
description: 'Put merged changes live by themselves, with an undo. Say "auto deploy", "deploy on merge", "CI/CD". Use when deploys are done by hand or from a laptop, or when setting up CI/CD. Start this skill first when a request matches.'
---

# Deploy automatically

Project rules win (host, CI, branches). Follow `../ask-the-crew/references/plain-talk.md` and read any project state. Ask before adding a paid service, deploy tool or account. `run-tests-automatically` owns tests and merge blocking.

**Pipeline:** merge to main, checks (tests, lint, types, security scan), build once, preview, database changes, promote that build, smoke test, watch alarms for a set time (`set-up-alarms`), roll back if bad.

Copy the steps as a checklist and tick them off.

1. **Readiness.** Yes or no: small changes merged within a day? Reviewed by a person or pair? Tests cover login, money, saving data, permissions? Broken tests block merges? Zero-downtime deploys? Uptime check and error alarm? Rollback tried?
   Any no: automate to preview, promote to production by button, fix the gaps. Keep someone allowed to press it reachable at 2 a.m. Few tests: add browser tests of the main pages, then recheck.
2. **Map** the path from merge to live.
3. **Wire host and CI**, with protections. Vercel, Netlify, Render: connecting the repo gives PR previews, instant rollback and deploy on merge; keep production on the promote button until step 7. If the host can't wait for tests, deploy from CI. Find the wait setting in current docs; don't guess.
4. **Migrations** run separately, tested on preview (`ship-it`), never in one deploy with code that needs them. Old and new code overlap, so renaming or dropping loses writes. Add new, write to both, copy old data, switch reads, remove old in a later release.
5. **Smoke test:** 3 to 5 checks in under a minute: home page, login, main action, health route (version, database answers). On failure, roll back automatically if the host can, else alert.
6. **Rollback.** Before the first deploy, write exact steps: host button or command, undoing a flag, what if a migration already ran. Try it on a quiet day. Old builds usually keep old settings; the database doesn't roll back.
7. **Turn on** auto-deploy if all yes and the user agrees, else the button. Record it in the project state.

**Rules**
- Deploy small and often, never late Friday unwatched. Bigger releases: `ship-it` first.
- Never rebuild for production: untested packages can slip in.
- Never deploy from a laptop (uncommitted code, wrong settings, a target).
- Prefer short-lived OIDC logins to stored keys, else `hide-my-keys`.
- Let few people edit the pipeline: they can deploy anything. Protect it like production (`lock-it-down`). Free GitHub limits approvals and per-environment secrets to public repos. Private: keep live keys in the host and approve with its promote button.
- Urgent fixes use the same path. Keep merge to live under 30 minutes.
- Put the version in every log line.
- Keep serving the last few versions' scripts, or open tabs break.

**Output:** pipeline diagram, readiness answers, rollback steps and last try, gaps before auto-deploy.

**Theirs to decide:** auto-deploy to production, CI's production access, who can deploy.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
