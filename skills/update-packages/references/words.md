# Words you'll see: Update packages

Plain meanings for the terms this skill uses. Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| Dependency (package) | Someone else's code your app uses, listed in `package.json`. |
| Direct vs transitive | Direct: you installed it. Transitive: a package your package pulled in. Most of your `node_modules` is transitive. |
| Semantic versioning (semver) | Version numbers like `15.2.4` = MAJOR.MINOR.PATCH. Patch = bug fixes. Minor = new stuff, nothing broken. Major = something **will** break. Versions starting with `0.` can break at any time. |
| Lockfile | `package-lock.json` (or `pnpm-lock.yaml`, `yarn.lock`): the exact version of every package installed, so every machine gets the same thing. |
| Changelog / release notes | The supplier's list of what changed in each version. Major versions usually have a migration guide too. |
| Security advisory (CVE) | A public notice that a version has a known security hole. CVE is the ID number it gets. |
| End of life (EOL) | The date a version stops getting fixes, including security fixes. |
| LTS (long-term support) | A version promised fixes for a long time. Run only LTS versions of Node.js in production. |
| Supply chain attack | An attacker gets bad code into your app by poisoning a package you install, instead of attacking your app directly. |
