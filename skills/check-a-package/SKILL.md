---
name: check-a-package
description: 'Check a package is real and safe before installing. Say "is this library safe", "should I use this package". Use before installing any new package or SDK, or when Claude or a tutorial suggests one.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: appsec-engineer
  level: basic
---

# Check a package

> **In plain English:** Reading the label before you eat something. Every package you add is code written by strangers that runs with full access to your app and your computer. Most are fine; a few are fakes or abandoned. Five minutes of checking beats a stolen key.
>
> **Use it when:** before adding any new package, SDK or plugin.
> **You get:** a verdict (add, add with care, don't add) with the evidence, and the safest way to install it.
> **Usually takes:** 5 to 15 minutes per package.
> **Phase:** Build (Lock 1)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Never install the package as part of checking it; the user decides after the verdict. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Why this matters

Attackers publish packages with names one letter off popular ones (typosquatting), or with names that AI assistants tend to invent (slopsquatting: the AI suggests `react-form-validatorz`, someone registered it with malware inside). Install scripts run the moment you install, before you ever import the package. And an abandoned package with a known hole stays in your app until someone notices.

## Workflow

Copy this checklist into the response and tick it off:

```
Package check progress:
- [ ] 1. Do we need it?
- [ ] 2. Is it the real one?
- [ ] 3. Is it alive?
- [ ] 4. What does it run on install?
- [ ] 5. Known holes?
- [ ] 6. License and size
- [ ] 7. Verdict and safe install
```

### 1. Need

Can the platform, the framework or a package already in the project do it? A 10-line helper beats a dependency for small jobs (left-pad lesson). Fewer packages, fewer doors.
**Four questions before adding:** who looks after it (one tired person?), how often do its updates break people, how long would the part we need take to write, and **who here will upgrade it** for the next years? Write one line on why it's there, next to it or in the README, so someone can remove it later.

### 2. Real

- Exact name matches the official docs or the project's GitHub README, not a search result or an AI suggestion alone.
- Registry page (npmjs.com/package/NAME) links to the expected repo, and the repo links back.
- Watch for look-alikes: extra letters, swapped dashes and dots, scoped copies (`@someone/react`).
- Brand-new package with a popular-sounding name and few downloads: stop and check twice.

### 3. Alive

Last publish date, open issues answered, more than one maintainer if possible, weekly downloads in a sensible range. Recent ownership change plus a sudden new release is a warning sign.

- **One-person projects** can be abandoned overnight. If it stops getting fixes, you own its holes: fix them yourself or remove it.
- **OpenSSF Scorecard** (scorecard.dev) scores a project's repo 0 to 10 on 18 checks, including maintained, code review, branch protection, pinned dependencies, signed releases and known holes. A low score on "Maintained" or "Code-Review" is worth a pause.
- **Brand-new versions:** most malicious releases are caught within a day or two. Newer package managers can wait before installing a fresh version (pnpm 11 waits 1 day by default with `minimumReleaseAge`; npm has `min-release-age` in days, off by default). Turn it on if the project allows.

### 4. Install scripts

Check the package's `package.json` for `preinstall`, `install` or `postinstall` scripts. Many legit packages have them (native builds like image or database drivers), but a small utility with one is suspicious.

Newer package managers block these scripts until you approve them (checked live 2026-12-14):
- **npm 12 and later:** blocked by default. npm lists what it skipped at the end of the install; approve only the ones you trust with `npm install-scripts approve` (saved in `allowScripts` in `package.json`), then `npm rebuild`. npm 12 also refuses dependencies from git links and random URLs unless you allow them.
- **pnpm 10 and later:** blocked by default; approve with `pnpm approve-builds` (saved in `allowBuilds` in `pnpm-workspace.yaml`).
- **Older npm:** install with `npm install --ignore-scripts` and see if it still works.

Never use a "allow all scripts" switch to make a warning go away.

### 5. Known holes

Look it up on osv.dev or GitHub Advisories, or run `npm audit` after install in a branch. Scanners only know packages they recognize and holes already reported, so a clean result is not proof of safety. A hole matters most if it's reachable from your code and known to be exploited (CISA's Known Exploited Vulnerabilities list). npm "provenance" (a verified link from the package to the source and build that made it) is a good sign when present.

### 6. License and size

MIT, Apache-2.0, BSD and ISC are easy. GPL or AGPL in a closed-source web app: stop and ask the user. Check bundle size (bundlephobia or the package page) for anything that ships to the browser.

### 7. Verdict

| Verdict | When |
|---|---|
| **Add** | Needed, real, alive, no surprise scripts, no open serious holes, license fine |
| **Add with care** | One concern with a workaround (pin the version, `--ignore-scripts`, server-only) |
| **Don't add** | Fake or unclear origin, abandoned with known holes, odd install script, license conflict |

Install with the project's package manager so the lockfile records the exact version, and commit the lockfile. Use `npm ci` (not `npm install`) in CI so builds use exactly what was checked.

**Updates are new packages.** A later version can be the poisoned one (it has happened to popular packages after a maintainer was phished). Read the changelog, keep the release-age wait on, and re-run steps 3 to 5 for big or surprising updates.

**See the whole tree**: `npm ls --all` shows every package your packages pull in. The same library can appear at several versions, and each version is a separate thing to check; the scanner in step 5 does this for you, which is why it must run on the whole lockfile.

**Risky jobs in their own box:** a package that parses untrusted files (PDF, image, office or XML converters) or needs broad server access can run as a small separate service your app calls with JSON, with no secrets or database access of its own. If it's compromised, it can't reach the rest of the app.

Ignore old advice to use `npm shrinkwrap`: npm 12 removed it, and `package-lock.json` already pins every nested version with an integrity hash. A published `name@version` can never be republished with different code on the npm registry (checked live in npm docs, 2026-12-15).

**Private package names:** if the project has its own internal packages, publish them under a scope you own (`@yourteam/name`). Otherwise someone can publish the same name publicly with a higher version and your install may grab theirs (dependency confusion).

## Common mistakes

- **Installing whatever the AI or a tutorial named** without checking it exists and is the right one.
- **Judging by stars alone.** Stars can be bought; check downloads, maintainers and history.
- **Not committing the lockfile.**
- **Adding a heavy package for one small function.**
- **Copying code from a random repo, gist or forum** instead of installing a known package. It skips every check above.
- **Trusting AI-written code blindly.** Research found roughly 40% of AI-suggested code in security-relevant tasks had holes. Review and test it like a stranger's code.
- **Clicking "allow all" on blocked install scripts.**

## Stays human

- Whether a license is acceptable for the business.
- Whether to accept a package with a known but unreachable hole.

## Next step

- Keep packages patched over time → `update-packages`.
- Turn on Dependabot alerts → `lock-it-down`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
