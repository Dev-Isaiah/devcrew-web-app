---
name: check-a-package
description: 'Check a package is real and safe before installing. Say "is this library safe", "should I use this package". Use before installing any new package or SDK, or when Claude or a tutorial suggests one. Start this skill first when a request matches.'
---

# Check a package

A package is a stranger's code with full access to your app and computer. Never install while checking; the user decides after the verdict. Project rules win. First read `plain-talk.md` in `../ask-the-crew/references/`, then any project state.

Copy the steps as a checklist and tick them off.

1. **Need.** Can the platform, framework or an installed package do it? Prefer a 10-line helper for small jobs. Ask how often updates break, how long our own version takes, and who will upgrade it. Note why in the README or beside it.
2. **Real.** Match the exact name to official docs or the project's GitHub README, not search or AI suggestions alone (attackers register names AI invents). Registry and repo must link to each other. Beware extra letters, swapped dashes or dots, scoped copies. New, popular-sounding, few downloads: stop, check twice.
3. **Alive.** Check last publish, answered issues, weekly downloads (stars can be bought). Prefer several maintainers. Beware a new owner plus sudden release. On OpenSSF Scorecard (scorecard.dev, 0 to 10), pause on low "Maintained" or "Code-Review". Most bad releases are caught within two days, so if allowed set a release wait: pnpm 11 `minimumReleaseAge` (default 1 day), npm `min-release-age` (days, default off).
4. **Install scripts.** Look for `preinstall`, `install`, `postinstall` in its `package.json`: normal for native builds, suspicious in small utilities. Approve only trusted ones, never "allow all":
   - npm 12+ blocks them: `npm install-scripts approve` (saved in `allowScripts`, `package.json`), then `npm rebuild`. Git and URL dependencies also need allowing.
   - pnpm 10+ blocks them: `pnpm approve-builds` (saved in `allowBuilds`, `pnpm-workspace.yaml`).
   - Older npm: `npm install --ignore-scripts`.
5. **Known holes.** Check osv.dev or GitHub Advisories, or after approval run `npm audit` in a branch. Include nested versions (`npm ls --all`). Clean isn't proof. Worst: reachable from your code and on CISA's KEV list. Only the user can accept an unreachable hole.
6. **License and size.** MIT, Apache-2.0, BSD, ISC: fine. GPL or AGPL in a closed-source web app: stop, ask the user, who decides if any license is acceptable for the business. Check browser bundle size.
7. **Verdict**, with evidence and the safest install:
   - **Add:** all steps pass, no open serious holes.
   - **Add with care:** one concern with a workaround (pinning, `--ignore-scripts`, server-only).
   - **Don't add:** fake, unclear origin, abandoned with holes, odd script, license conflict.

- Install with the project's package manager and commit the lockfile; use `npm ci` in CI, never `npm shrinkwrap`.
- Updates can be poisoned: read the changelog; redo steps 3 to 5 if big or surprising.
- Risky jobs (like parsing untrusted files) can run as a separate service without secrets or database access.
- Scope internal packages (`@yourteam/name`), or a public copy may get installed.
- Don't copy code from random repos or forums. Review and test AI code too.
- Next: `update-packages` to patch, `lock-it-down` for Dependabot alerts.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
