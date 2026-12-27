# Free GitHub account

Checked December 2026. Recheck docs.github.com/en/billing before money decisions.

Public only, with the free way on private:

- Rulesets, branch protection, auto-merge: `protect-main.md`
- Required reviews, code owners: ask by name, write the rule down
- Environments: host's live and preview settings
- Pages, wiki: free static host, `docs/`
- Secret scanning, push protection (Pro doesn't add these or CodeQL, so never suggest it for them): gitleaks before commits and in checks
- CodeQL: security lint rules in checks
- Dependency review on PRs: Dependabot alerts, `npm audit` in checks
- Private security reports: email in `SECURITY.md`

Monthly: Actions free on public (normal machines); private $12, about 2,000 Linux minutes. Per minute, each job rounded up: `ubuntu-slim` $0.002, Linux $0.006, Windows $0.010, Mac $0.062. Artifacts and packages 500 MB, cache 10 GB per repo, LFS 10 GB.

Limits: file warns at 50 MB, refused over 100 MB (use storage or a release); push 2 GB; repo under 10 GB; release file under 2 GB; jobs 6 hours. Pages: 1 GB, no shops, paid apps, passwords or cards. Timed checks on public repos stop after 60 idle days.
