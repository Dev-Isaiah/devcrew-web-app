# What a free GitHub account can do

**Checked on GitHub's own docs, December 2026.** Prices and limits change. Before you quote a number to someone deciding about money, look it up again: https://docs.github.com/en/get-started/learning-about-github/githubs-plans and https://docs.github.com/en/billing.

This is for a **free personal account**. "Private" means a private repo owned by that account.

## Yes or no

| Feature | Public repo | Private repo | Free way on a private repo |
|---|---|---|---|
| Repos and people helping | Unlimited | Unlimited | |
| Issues, labels, milestones, Projects boards | Yes | Yes | |
| Pull requests, comments, asking for a review | Yes | Yes | |
| Draft pull requests | Yes | Yes, no limit listed in the docs | If the button is missing, put "Draft:" in the title |
| Discussions | Yes | Yes | |
| **Branch protection and rulesets** | Yes | **No** | A push guard on your computer (`protect-main.md`) |
| **Required reviews, code owners** | Yes | **No** | Ask for a review by name; write the rule down |
| **Auto-merge** | Yes | **No** | `gh pr checks --watch && gh pr merge --squash` |
| **Environments** (approval before going live, separate secrets) | Yes | **No** | Your host's own live and preview settings |
| **Pages** (a free website from the repo) | Yes | **No** | A free host for static sites |
| **Wiki** | Yes | **No** | A `docs/` folder |
| Dependabot alerts, security fixes, regular updates | Yes | Yes | Turn them on; they start off |
| List of packages (dependency graph, SBOM download) | Yes | Yes | |
| **Secret scanning and push protection** | Yes | **No** | gitleaks before each save, and again in your checks |
| **Code scanning (CodeQL)** | Yes | **No** | A lint tool with security rules in your checks |
| **Dependency review on a pull request** | Yes | **No** | Dependabot alerts, and `npm audit` in your checks |
| Private security reports, advisories | Yes | **No** | An email address in `SECURITY.md` |
| Proof of where a build came from (attestations) | Yes | **No** | |
| Releases, and locked (immutable) releases | Yes | Yes | |
| More than one reviewer on a pull request | One at a time | One at a time | Mention the other person in a comment |
| Read-only helpers | Anyone can read | **No**, helpers can always write | A free organization |

Paying for GitHub Pro adds the branch rules, code owners, auto-merge, Pages and wiki on private repos. It does **not** add secret scanning, push protection or code scanning there: those aren't sold to personal accounts for private repos. So don't suggest Pro for those.

**Push protection for your account** is on for everyone and stops known keys going to any **public** repo. It doesn't watch private ones.

## How much you get each month

| Thing | Free amount | Good to know |
|---|---|---|
| Checks (Actions) in **public** repos | Free on GitHub's normal machines | Bigger machines always cost money |
| Checks (Actions) in **private** repos | **$12 of machine time**, about 2,000 Linux minutes | See the price list below |
| Files saved by checks (artifacts) and packages | 500 MB in total | Counts by the hour, so old files eat it |
| Saved downloads (cache) | 10 GB per repo | Unused ones are cleared after 7 days |
| Codespaces (a computer in the browser) | 120 core hours and 15 GB | 60 hours on the smallest machine. Stop it when done |
| Large file storage (Git LFS) | 10 GB stored, 10 GB downloaded | |
| Packages downloaded | 1 GB | |

**Machine prices per minute:** small Linux (`ubuntu-slim`, 1 core) $0.002, Linux on Arm $0.005, normal Linux $0.006, Windows $0.010, Mac $0.062. So the free $12 is about 6,000 small Linux minutes, 1,200 Windows minutes or 190 Mac minutes.

- **Every job rounds up to a whole minute.** Ten 5-second jobs cost ten minutes.
- **No card on the account:** checks on private repos stop when the free amount is gone, and start again next month.
- **With a card:** you pay for the extra unless a budget has "Stop usage when budget limit is reached" ticked.
- Older guides say "2,000 free minutes". That's now a dollar amount.
- Copilot code review uses this same allowance on private repos.

## Limits worth knowing

| Limit | Number |
|---|---|
| One file | Warning at 50 MB, refused at 100 MB |
| One push | 2 GB |
| Whole repo | Keep it under 10 GB; under 1 GB is comfortable |
| File on a release | Under 2 GB each, up to 1,000 files, no total limit |
| Jobs at once | 20 (5 on Mac) |
| One job | 6 hours |
| Pull request GitHub can show | About 20,000 lines or 300 files |
| Pages site | 1 GB, about 100 GB of visits a month |

- **Pages isn't for running a business.** GitHub's rules don't allow it for an online shop or a paid app, or for pages that take passwords or card numbers. Docs and portfolios are fine.
- **Timed checks stop by themselves** in a public repo after 60 days with no activity. GitHub emails first.

## Help

Free accounts get the community forum and the docs, plus support for account, security and abuse problems. Support by email for everything else is for paid plans.
