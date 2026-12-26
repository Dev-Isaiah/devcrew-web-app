# Upgrade checklist

Use one copy per pull request. Commands use npm as the example; use the project's own package manager if it has one (pnpm, yarn, bun).

---

## A. Before you start

- [ ] Which bucket is this? (security fix / runtime or framework end of life / patch and minor / one major / developer tools)
- [ ] Main branch is green right now. Why: if it's already broken, you can't tell whether your update broke it.
- [ ] New branch, for example `deps/next-16` or `deps/security-2026-11`.
- [ ] For a major version: open the changelog and the migration guide. List every breaking change that could touch this app. Search the code for each one (for example a renamed function or a removed option).
- [ ] For a major runtime change (Node.js): check the host supports it and update every place the version is set (`.nvmrc`, `package.json` "engines", CI config, the host's project setting).

## B. Do the update

- [ ] Update only what this pull request is about: `npm install <package>@<version>` (or let the bot's pull request do it).
- [ ] The lockfile changed and is part of the commit. Don't delete and regenerate it. Why: regenerating it silently upgrades hundreds of other packages.
- [ ] Look at the lockfile diff: did anything unexpected change? Any new package you didn't ask for? Any new install script (`preinstall`, `install`, `postinstall`)?
- [ ] Apply the code changes the migration guide asks for. Many frameworks ship an automatic code updater (a "codemod"); run it, then read every change it made.

## C. Prove it works

- [ ] Clean install from the lockfile: `npm ci`.
- [ ] The project's full check command (type check, lint, tests, build). All green. No tests deleted, skipped or weakened.
- [ ] `npm audit` again: the targeted advisory is gone, and nothing new and serious appeared.
- [ ] Preview deployment (for example the Vercel preview link) builds and loads.
- [ ] Smoke test by hand the screens and flows that use the package. For a framework or runtime upgrade: sign up or log in, the main task of the app, anything with payments, and one page that loads data.
- [ ] Check the browser console and the server logs on the preview for new warnings or errors.

## D. Pull request notes

```markdown
## Dependency update: <package> <old version> → <new version>

**Bucket:** security fix | runtime/framework end of life | patch & minor | major | dev tools
**Why now:** <e.g. "fixes advisory GHSA-xxxx (high), reachable from the upload route">

**What changed (from the changelog):**
- <breaking change and what we did about it>
- <behavior change worth knowing>

**How it was tested:**
- [ ] Full check command green
- [ ] Preview checked: <URL>
- [ ] Smoke tested: <screens / flows>

**Risk and rollback:** <low / medium / high>. Roll back by reverting this pull request.
<For runtime changes: also set the host's runtime version back.>

**Not done here (follow-ups):** <deprecation warnings left, next major waiting, ticket links>
```

## E. After merge

- [ ] Watch errors and key pages after release (`ship-it`).
- [ ] Close the alert or bot pull request it replaces.

---

## Vetting a new package (ask the human before installing)

- [ ] **Need:** what does it do that we can't do in a few lines we'd test ourselves? Is there already a package in the project that does it?
- [ ] **Name:** exact spelling matches the official docs or repository (typosquatting check). Don't trust a name only because an AI or a forum suggested it; confirm it exists and is the one you meant (`npm view <package>`).
- [ ] **Source:** the npm page links to a real source repository, and the code there matches what's published.
- [ ] **Popularity and age:** weekly downloads and how long it has existed. Be wary of very new packages with few downloads that claim to do something popular.
- [ ] **Alive:** last release date, open issues answered, more than one maintainer for anything important, repository not archived.
- [ ] **Install scripts:** does it run `preinstall` / `postinstall`? If yes, why does it need to?
- [ ] **Size and spread:** how many transitive packages does it pull in? Each one is more code from more strangers.
- [ ] **License:** compatible with how the project is used (ask the human if unsure).
- [ ] **Decision recorded:** human said yes; for bigger choices, write a decision record (`save-a-decision`).

## Spotting an abandoned package (quarterly)

- No release in 12+ months, and open security issues with no answer.
- Repository archived, or the maintainer has said it's unmaintained.
- Doesn't support your framework or runtime's current major version.

Then: ticket a replacement plan. Don't swap packages without asking.

---

## Example `.github/dependabot.yml`

A starting point. Adjust the schedule and groups to the project. Check GitHub's Dependabot options reference for the current keys.

```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    # Group patch and minor updates into one pull request; majors still come one by one.
    groups:
      minor-and-patch:
        patterns:
          - "*"
        update-types:
          - "minor"
          - "patch"
    # Wait a few days after a release before proposing it (security updates are not delayed).
    # GitHub waits 3 days by itself; this makes it longer.
    cooldown:
      default-days: 5
      semver-major-days: 14

  # Keep GitHub Actions used in CI up to date too.
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "monthly"
```

Security alerts and security update pull requests are switched on in the repository's settings (Advanced Security), not in this file. All of Dependabot is free on private repos too, and its alerts start switched off. Each of its pull requests runs your checks, and on a private repo that uses your free minutes: grouping keeps it small.

Using Renovate instead? Start from its recommended best-practices preset and set a minimum release age; see Renovate's "Upgrade best practices" page.
