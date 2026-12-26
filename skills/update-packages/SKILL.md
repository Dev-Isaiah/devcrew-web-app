---
name: update-packages
description: 'Update packages safely, security fixes first. Say "update packages", "npm audit", "upgrade Next.js". Use automatically at the monthly checkup, or when a security alert or update pull request appears.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: devops-engineer
  level: beginner
---

# Update packages

> **In plain English:** Your app is built from other people's code (packages), like a restaurant cooking with ingredients from many suppliers. Suppliers send recalls (security fixes) and sometimes change their recipes (big new versions). Washing a few dishes every day is easy; facing a month of dirty dishes is miserable. Same with updates: small and often beats big and rare.
>
> **Use it when:** monthly during the checkup, whenever a security alert or update pull request shows up, and before adding any new package.
> **You get:** an update plan in priority order, then small pull requests, each tested and explained.
> **Usually takes:** 15 to 30 minutes for a round of small updates; half a day to a few days for a major framework upgrade.
> **Phase:** Maintain, Build

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills name a package manager, an update bot, an update schedule, version pins or a list of approved packages, follow those. This skill fills the gaps.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Safety rules (each with its why)

1. **Never add, remove or swap a dependency without asking the human first.** Why: every package is code from a stranger that runs with your app's full access, including its secret keys in environment variables. Adding one is a decision, not a detail.
2. **Security fixes first.** Critical and high first, in code the app actually uses. Why: these are the holes attackers already know about.
3. **One major upgrade per pull request.** Patches and minors can share one pull request if tests pass. Why: when something breaks, you know which upgrade did it, and undoing it is one revert.
4. **Read the changelog and migration guide for every major version** (and any minor bump of a `0.x` package). Why: a major version means the authors are telling you something will break. The changelog says what.
5. **Go one major at a time** (14 → 15 → 16, not 14 → 16). Why: each guide assumes you're coming from the version right before it.
6. **Commit the lockfile, and install from it in CI** (`npm ci`, not `npm install`). Why: without it, two machines can install different versions and you test something other than what you ship.
7. **Run the full test command and check the preview deployment before merging.** Never merge a red build. Why: an update can pass install and still break a page nobody tested.
8. **Never run `npm audit fix --force` without reading what it will change.** Why: `--force` is allowed to jump major versions, which can break the app while claiming to fix it.
9. **Wait a few days before taking a brand-new release** (security fixes excepted). Why: poisoned versions are usually spotted and pulled within days. Bots can enforce this (Dependabot's cooldown, Renovate's minimum release age).
10. **Never delete, skip or weaken a test to make an upgrade pass** (same rule as `test-first`). Why: the test failing is the upgrade warning you; silencing it ships the bug.
11. **Silencing a scanner alert is not a fix.** If you must accept one, write down why and when to recheck. Why: a hidden alert is forgotten, not fixed.

## Workflow

Copy this checklist into the response and tick it off:

```
Update progress:
- [ ] 1 Saw where we stand (alerts, outdated list, runtime and framework support)
- [ ] 2 Sorted updates into priority buckets
- [ ] 3 Upgraded one bucket at a time on its own branch (references/upgrade-checklist.md)
- [ ] 4 Blocked updates recorded with a reason and a recheck date
- [ ] 5 Merged with tests green and preview checked, then watched after release
```

### 1. See where you stand

- `npm outdated`: shows **Current** (installed), **Wanted** (newest allowed by `package.json`) and **Latest** (newest published). Wanted ≠ Latest usually means a major version is waiting.
- `npm audit`, plus the code host's security alerts (for example Dependabot alerts on GitHub).
- Runtime: check `.nvmrc`, `package.json` "engines" and the host's setting (for example the Node.js version in Vercel project settings). Compare with the Node.js release page. Plan the move at least 3 months before end of life.
- Framework: is your major version (for example Next.js) still getting security fixes?

### 2. Sort into buckets, in this order

| Order | Bucket | Example |
|---|---|---|
| 1 | Security fixes (critical, high) in code the app uses | `npm audit` high in a package used by login |
| 0 | Holes being used in real attacks right now (listed in CISA's Known Exploited Vulnerabilities list) | Same day, before anything else |
| 2 | Runtime or framework near end of life | Node.js version losing support in 2 months |
| 3 | Patch and minor updates of app packages | `zod 3.23.1 → 3.23.8` |
| 4 | Major updates, one at a time | `next 15 → 16` |
| 5 | Developer tools (linters, test tools, types) | `eslint`, `@types/*` |

Transitive security fix? Update the **direct** package that pulls it in, rather than forcing the transitive version. Why: forcing a version the parent wasn't built for can break it in odd ways.

### 3. Upgrade one bucket at a time

Follow `references/upgrade-checklist.md` for each pull request: branch, update, read the changelog, run the full check command, check the preview, smoke-test the screens that use the package, then write the pull request.

### 4. When no fix exists yet

1. Check whether the app actually reaches the vulnerable code (is the affected function even called?).
2. Apply the advisory's workaround if there is one, or turn off the affected feature if the risk is high (human decides).
3. Record it: package, advisory, why you can't update, workaround, recheck date. Make a ticket.
4. Recheck at every monthly checkup. If the package is abandoned, plan a replacement (ask first).

### 5. Merge and watch

Merge, then watch errors and key pages for a while after release (see `ship-it`). Big framework or runtime upgrades go through the full `ship-it` gate.

## Automate the boring part

Turn on an update bot so updates arrive as small pull requests instead of piling up. Pick **one**: Dependabot (built into GitHub) or Renovate (works on more platforms, more options). Why only one: two bots open duplicate pull requests for the same update.

- Turn on security alerts and security update pull requests.
- Schedule version updates weekly, and **group** patch and minor updates into one pull request so the team isn't buried.
- Keep the cooldown (wait a few days after a release) for non-security updates.
- Auto-merge only patch updates of developer tools, only with good tests, and only if the human agrees.

An example `.github/dependabot.yml` is in `references/upgrade-checklist.md`.

## Before adding a new package (ask the human first)

Supply chain attacks work because installing a package is so easy. Before suggesting one, check (full list in `references/upgrade-checklist.md`):

- **Do we need it?** If it replaces 20 lines of code you could write and test, write them.
- **Is it the real one? (typosquatting)** Attackers publish look-alike names (`reacct`, `lodahs`). Check the exact spelling, the npm page, the linked source repository and the download count. AI tools sometimes suggest package names that don't exist, and attackers register those names too. Why: a fake package can read every secret your app can.
- **Is it alive?** Recent releases, a maintainer who answers issues, more than one maintainer for important packages. Why: an abandoned package never gets its next security fix.
- **Does it run code on install?** Look for `preinstall` or `postinstall` scripts. Watch for new install scripts appearing in an update. Why: install scripts run on your machine and in CI before any of your tests do.

## Also check

- **Runtimes retire too.** Check the host's supported versions of Node.js (or Python, etc.) each month. Example from Vercel's docs (checked live 2026-12-14): only Node.js **26.x (default), 24.x and 22.x** are offered; 20.x is gone. Only the major version is yours to pick (project settings or `engines.node` in package.json, which wins); Vercel rolls minor and patch updates for you, and the build and the function can be on slightly different minor versions. `vercel project list --update-required` lists projects hit by an upcoming deprecation. **Watch out for open ranges:** if `engines.node` says something like `>=20`, Vercel moves you to the newest major (26) on your next deploy without asking. Node 26 also turns on HTTP/2 for `fetch` by default (opt out with `VERCEL_FETCH_DISABLE_H2=1`). Pin the major (`"26.x"`) and upgrade on purpose. Move a version up **before** the host forces it, through the normal pipeline.
- **Small and often.** One package bucket per pull request, through `deploy-automatically`, so a bad update is one rollback away and easy to spot.
- **A package that surprises you?** Write two or three small tests of only what you use from it. They tell you at the next upgrade whether it still behaves.
- **Alerts and fixes are two jobs.** Vulnerability alerts and branch rules are set up by `lock-it-down`; whether a new package is trustworthy is `check-a-package`. This skill does the upgrade.

## Output

An update plan (buckets, in order, with what's blocked and why), then one pull request per bucket or per major upgrade, using the pull request notes in `references/upgrade-checklist.md`. Blocked updates go in the tracker with a recheck date.

## Common mistakes

- **Letting update pull requests pile up.** Fifty waiting updates feel impossible; three a week feel like nothing.
- **Updating everything in one pull request.** When it breaks, nobody knows which package did it.
- **`npm install` in CI instead of `npm ci`.** CI quietly tests different versions than the lockfile.
- **Deleting the lockfile to "fix" an install error.** That upgrades hundreds of transitive packages at once, untested.
- **Skipping the changelog because tests passed.** Tests don't cover everything, and changelogs warn about behavior changes tests miss.
- **Staying on an end-of-life runtime because "it still works".** It works until a security hole that will never be fixed.
- **Installing whatever package an answer suggests.** Check it first, and ask.

## Stays human

Claude checks, plans, upgrades on a branch and explains; people decide:
- Adding, removing or replacing any dependency.
- Accepting a known vulnerability that can't be fixed yet, and for how long.
- Turning on auto-merge, and for which kinds of updates.
- When to do a big framework or runtime upgrade, and how much time it gets.
- Merging to the main branch.

## Next step

Upgrade merged → `ship-it` to watch it after release. Big upgrade exposed messy code → `clean-up-code`. Upgrade touches login, permissions or payments → `security-check`.
New package to add → `check-a-package` first. Runtime upgrade → `deploy-automatically` to roll it out.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
