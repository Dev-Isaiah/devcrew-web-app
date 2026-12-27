---
name: update-packages
description: 'Update packages safely, security fixes first. Say "update packages", "npm audit", "upgrade Next.js". Use automatically at the monthly checkup, or when a security alert or update pull request appears. Start this skill first when a request matches.'
---

# Update packages

Small and often, security first. Project rules win (package manager, bot, schedule, pins, approved list); npm is the example. First read `../ask-the-crew/references/plain-talk.md` and the project state.

Copy the steps as a checklist and tick them off.

1. **Look.** `npm outdated`, `npm audit`, code host alerts. Every round, and at least monthly, check the runtime (`.nvmrc`, `engines`, CI, host setting) against its release page and the host's versions. Node.js: only LTS in production. Plan moves 3+ months before end of life. Does the framework major still get security fixes?
2. **Sort, in order:**
   1. Exploited now (CISA KEV list): same day
   2. Critical and high security fixes in code the app uses
   3. Runtime or framework near end of life
   4. Patch and minor (can share one PR if tests pass)
   5. Majors: one per PR, one version at a time
   6. Developer tools
3. **Upgrade one bucket at a time.**
   - Branch from green main, like `deps/next-16`.
   - Major, or minor of a `0.x` package: read the changelog and migration guide, search the code for each breaking change. Read all codemod changes.
   - Runtime: check host support, update every place it is set.
   - `npm install <package>@<version>`, only this PR's packages. Transitive hole: update the direct package that pulls it in; don't force the version.
   - Commit the lockfile. Check its diff for unexpected packages or new install scripts (they run before any test).
   - `npm ci`, full check command, `npm audit`: advisory gone, nothing new and serious.
   - Before merging, smoke-test affected screens by hand in the preview, with browser console and server logs. Framework or runtime: also login, main task, payments, a data page.
4. **No fix yet?** Is the vulnerable code reached? Apply the advisory's workaround, or if risk is high ask about turning the feature off. Track package, advisory, why blocked, workaround and recheck date. Recheck monthly.
5. **Merge and watch** errors and key pages (`ship-it`; full gate for big framework or runtime upgrades). Release each bucket through `deploy-automatically` for easy rollback. Close replaced alerts and bot PRs.

**Never:**
- Add, remove or swap a dependency without asking: it can access your secrets.
- Merge a red build, or delete, skip or weaken a test to pass (`test-first`).
- Run `npm audit fix --force` without reading the changes: it can jump majors.
- Delete or regenerate the lockfile to fix an install: it upgrades hundreds of packages untested.
- Use `npm install` in CI; use `npm ci`.
- Take a release only days old, except security fixes: it may be poisoned.
- Call a silenced alert fixed. Record why and when to recheck.

**Vercel (checked 2026-12-14):** Node 26.x (default), 24.x, 22.x; it rolls minor and patch itself. `engines.node` beats project settings. Open ranges like `>=20` jump majors on deploy: pin your major (like `"26.x"`) and upgrade on purpose. Upgrade before the host forces it. Node 26 `fetch` uses HTTP/2; opt out with `VERCEL_FETCH_DISABLE_H2=1`. Affected projects: `vercel project list --update-required`.

**New package** (`check-a-package`, then ask):
- Needed, or 20 lines we could write? Already have one?
- Exact name (`npm view <package>`)? AI may invent names.
- Source repo matches? Beware new, low-download lookalikes.
- Recent releases, issues answered, 2+ maintainers if important?
- Why any install scripts? How many transitive packages? License fits (ask if unsure)?
- Record big choices (`save-a-decision`).

**Abandoned (check quarterly):** archived or unmaintained, no release in 12+ months with unanswered security issues, or no support for your current major. Ticket a replacement plan; ask first.

**Surprising package:** write 2 or 3 small tests of what you use.

**Bot:** only one, Dependabot or Renovate (best-practices preset, minimum release age). Turn on security alerts (off by default) and security update PRs in repo settings. Group updates: private repo checks use free minutes. Auto-merge only dev tool patches, with good tests and the human's yes. `.github/dependabot.yml` (check GitHub's reference for keys): `npm` weekly, minor and patch grouped, `cooldown` of `default-days: 5`, `semver-major-days: 14` (security updates skip it); `github-actions` monthly.

**Output:** the plan (buckets in order, what's blocked and why), then PRs with:

```markdown
## Dependency update: <package> <old> to <new>
**Bucket:** security | runtime/framework EOL | patch & minor | major | dev tools
**Why now:** <advisory ID, severity, reachable from where>
**What changed:** <breaking or behavior change, what we did>
**Tested:**
- [ ] Full check green
- [ ] Preview: <URL>
- [ ] Smoke tested: <screens>
**Risk and rollback:** <low/medium/high>. Revert this PR. <Runtime: reset host version too>
**Follow-ups:** <deprecations, next major, tickets>
```

**Theirs to decide:** dependency changes, accepting a known hole and for how long, auto-merge, big upgrade timing, merging to main.

**Next:** `ship-it`. Messy code: `clean-up-code`. Login, permissions or payments: `security-check`. Alerts: `lock-it-down`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
