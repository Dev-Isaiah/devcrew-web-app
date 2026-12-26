# Monthly checklist

Walk every section. Write the evidence next to each item (a number, a date, a screenshot description, a command's output). An item you can't check is red until someone checks it.

Everything here is **read-only**. Anything that changes the app, the code, a plan or someone's access becomes a ticket or waits for a human's go-ahead.

Commands use npm as the example. Use the project's own package manager (pnpm, yarn, bun) if it has one.

---

## 1. Dependencies and security updates (→ `update-packages`)

- [ ] Open security alerts: check the code host's alerts (for example Dependabot alerts on GitHub) and run `npm audit`. Count by severity (critical, high, moderate, low).
- [ ] Update pull requests waiting: how many Dependabot or Renovate pull requests are open, and how old is the oldest?
- [ ] `npm outdated`: how many packages are behind by a major version (the first number changed, which means breaking changes)?
- [ ] Runtime version: what Node.js version does the app run on (`.nvmrc`, `package.json` "engines", the host's project settings)? Is it still supported on the Node.js release page? How many months until end of life?
- [ ] Framework version (for example Next.js): is the version in use still getting security fixes?

| Color | When |
|---|---|
| Green | No critical or high alerts. Update pull requests under 2 weeks old. Runtime supported for 6+ months. |
| Yellow | Moderate alerts, update pull requests piling up (5+ or older than a month), or runtime end of life within 6 months. |
| Red | Any open critical or high alert in code the app actually uses, or runtime end of life within 3 months or already past. |

## 2. Tech debt (→ `clean-up-code`)

- [ ] The debt list exists and was touched in the last month.
- [ ] Anything new added since last time? Anything slowing work that isn't on the list yet (ask the human: "what was annoying to change this month?")
- [ ] Is the top item scheduled in the current or next cycle?
- [ ] Did the agreed share of the cycle (for example 10 to 20%) actually go to debt?

| Color | When |
|---|---|
| Green | List current, top item scheduled. |
| Yellow | List stale, or nothing paid down in two cycles. |
| Red | No list at all, or a debt item caused a bug or outage this month. |

## 3. Monitoring and alerts (→ `set-up-alarms`)

- [ ] Error tracker (for example Sentry) received events this month. A month of zero errors usually means it's broken, not that the app is perfect.
- [ ] Uptime check is still running and pointed at the right address (domains and routes change).
- [ ] Every alert that fired this month got a response. Any alert that fired and was ignored: fix it or delete it.
- [ ] The people who get alerts are still the right people, with working phone numbers or channels.
- [ ] Noise: how many alerts fired? If more than a few needed no action, they need tuning.

| Color | When |
|---|---|
| Green | Error tracker and uptime check both reported this month, alerts answered. |
| Yellow | Noisy alerts, or alert recipients out of date. |
| Red | No events received, uptime check off, or an alert fired and nobody acted. |

## 4. Backups (→ `test-backups`)

- [ ] The newest backup exists and is from the expected schedule (for example last night).
- [ ] Backups cover what matters: database, plus uploaded files and settings if they can't be rebuilt.
- [ ] The last restore drill is within its schedule (see `test-backups`).
- [ ] Retention: how far back can you go? Does that still match what the team agreed?

| Color | When |
|---|---|
| Green | Recent backup confirmed, drill within schedule. |
| Yellow | Drill due within a month. |
| Red | No recent backup found, or no restore ever tested, or drill overdue. |

## 5. Features nobody uses

- [ ] Any feature with a success measure whose read date has passed? Was it read?
- [ ] Any feature with close to zero use in the last month that still needs upkeep (its own dependencies, support questions, bugs)?

| Color | When |
|---|---|
| Green | Measures read on time; no obvious dead weight. |
| Yellow | A feature looks unused and needs a keep, improve or retire decision. |
| Red | An unused feature is causing bugs, cost or security exposure. |

## 6. Bills and usage limits

For each service (hosting, database, email, error tracker, domain, analytics, AI APIs, anything with a card on file):

- [ ] This month's bill vs last month's. Jumps over about 20% need a reason.
- [ ] Usage vs plan limits: database size, storage, bandwidth, function runs, emails, seats, API calls.
- [ ] Spend alerts or caps switched on where offered.
- [ ] Anything paid for but unused.

| Color | When |
|---|---|
| Green | Bills steady, usage under 80% of limits, spend alerts on. |
| Yellow | Unexplained jump, usage 80 to 90%, or no spend alerts. |
| Red | Usage over 90% of a limit, or a bill the team can't explain. |

## 7. Expiring things

Update the expiry list. For each item: what, expiry date, owner, auto-renew on or off, who pays.

- [ ] Domain names (registrar shows the expiry date and auto-renew setting).
- [ ] SSL certificates on every domain and subdomain (the browser's padlock shows the expiry date; hosts usually renew automatically).
- [ ] API keys, personal access tokens, OAuth client secrets, webhook secrets with expiry dates.
- [ ] Free-tier projects that pause after low activity, and trial accounts that end.
- [ ] Payment cards on file (expiry month).
- [ ] Anything contractual: paid licenses, support plans.

| Color | When |
|---|---|
| Green | Nothing expires within 60 days, or auto-renew is on and the card is valid. |
| Yellow | Something expires in 30 to 60 days with a ticket already open. |
| Red | Something expires within 30 days with no plan, or the expiry date is unknown. |

## 8. Access (quick monthly pass; the full review is quarterly)

- [ ] Did anyone leave, change role or finish a contract this month? Their access is gone everywhere, and shared secrets they knew were rotated.
- [ ] Any new admin added this month? Is it still needed?
- [ ] Every admin account has two-factor login (2FA) on.

| Color | When |
|---|---|
| Green | No changes, or changes fully handled. |
| Yellow | Someone has more access than they need. |
| Red | A person who left still has access, or a secret they knew wasn't rotated, or an admin without 2FA. |

## 9. Docs and `CLAUDE.md`

- [ ] README setup steps still work (try them, or ask who last set up a fresh machine).
- [ ] `CLAUDE.md` matches current rules: commands, folder layout, conventions, the DevCrew block.
- [ ] The project state matches reality (where it lives: the ask-the-crew skill's `references/project-state-source.md`). In file mode it must also match the tracker; if they disagree, say so and ask which is right.
- [ ] Decision records still match what the code does. If a decision changed, it needs a new record (`save-a-decision`).

| Color | When |
|---|---|
| Green | Docs match reality. |
| Yellow | Small drift (a renamed command, an outdated screenshot). |
| Red | Setup steps fail, or `CLAUDE.md` gives instructions that would now cause harm. |
