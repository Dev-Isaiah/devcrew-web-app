# Phase signals

Judge from evidence (files, commits, tickets, users), not what the project state claims. If they differ, evidence wins and you flag the gap. Pick the earliest phase whose exit test is **not** met.

| Phase | Signals | Move on when |
|---|---|---|
| **Idea** | No `docs/v1.md`. Still asking whether and for whom | The team agrees the problem is real, who it's for, and how much time it's worth |
| **Plan** | v1 idea agreed, but no finish line, milestones, ticket checks, stack decision or project state | `docs/v1.md` has a 5 to 8 item finish line, the first milestone's tickets have acceptance criteria, the stack is recorded |
| **Design** | Tickets exist, but the next need screens or tables nobody has designed | The milestone's screens have a flow, the app has a map and theme, new tables are designed and reviewed |
| **Build** | Dated active milestone, tickets moving, code merging. No real users yet, or a new feature on a live product | Someone actually using it has checked every finish line item |
| **Ship** | Finish line nearly met. Talk of deploy, domain, first users | Released to real users with a rollback plan, monitoring, and a backup actually restored once |
| **Run** | Real people use it: support, user bugs, alerts | No exit while live. New features loop back to Plan or Build |
| **Maintain** | Live and stable: updates, tech debt, checkups, retiring features | No exit. Runs alongside Run |

**Check, fastest first:** project state and its date (over two weeks old: verify everything); `docs/v1.md` (finish line, not-doing list, time limit); tracker (also overdue items and criteria); repo (also deploy config, production URL); users (support inbox, analytics, error alerts, outside logins).

## What to run, in order

Walk down the phase's list. The first line that's true and **not done yet** wins. Look for proof before calling something done.

### Idea
1. Unsure who has the problem: `talk-to-users`
2. Unsure it's worth building: `test-my-idea`
3. Big bet, or others must agree: `explain-my-idea`

### Plan
1. No v1 finish line: `new-project`
2. Tools not picked: `what-matters-most`, then `pick-my-stack`
3. Login, money, personal data or several kinds of user: `plan-permissions`, then `what-could-go-wrong`, `legal-check`
4. Owner accounts lack a second login step: `lock-my-accounts`
5. Many parts or services: `draw-the-app`, `plan-the-api`
6. No tickets with checks: `plan-the-build`
7. No setup steps, folders or code rules: `write-the-readme`, `organize-the-code`, `set-code-rules`

### Design
1. Next screens not planned: `plan-screens`
2. No theme: `pick-colors-and-fonts`
3. Unsure it makes sense to people: `make-a-mockup`, then `watch-users-try`
4. New data to store: `add-a-table`. Tables unchecked: `check-database`

### Build
Must, once per project:
1. Code not in Git: `save-my-work`. No GitHub copy, or settings never checked: `set-up-github`
2. Keys in the code, or no plan for them: `hide-my-keys`
3. Safety guards off: `lock-it-down`
4. No tests on risky logic (money, permissions): `test-first`
5. Tests don't run by themselves: `run-tests-automatically`

The next ticket needs:

6. Accounts: `add-login`
7. AI: `add-an-ai-feature`, then `guard-my-ai`
8. An outside service: `connect-a-service`
9. Anything else: `pick-a-skill.md`

Work just finished:

10. Bug reported: `fix-a-bug`
11. Change ready: `review-my-code`, plus `security-check` if it touches login, money, uploads or customer data
12. Ticket finished: `is-it-done`, then `wrap-up`
13. Screens finished: `check-accessibility`, `try-to-break-it`

Otherwise:

14. New cycle: `plan-the-build`
15. Nothing above: `whats-next`

### Ship
Must, before the first real users:
1. Test and live share data: `set-up-environments`
2. Security not checked: `security-check`, then `check-my-login` if there's login
3. Backup restore never tried: `test-backups`
4. Nobody would notice a break: `set-up-alarms`
5. No spending alerts: `watch-my-bill`
6. Users can't reach you: put an email address or contact form where they'll find it (`build-a-form`)
7. Personal data but no terms or privacy page: `legal-check`
8. App sends email: `set-up-email-sending`
9. Not tried on phone and computer, or only in one browser: `fit-every-screen`
10. All done: `ship-it`

When it fits:

11. No custom domain: `connect-my-domain`. No browser safety settings: `add-security-headers`
12. Deploys by hand: `deploy-automatically`
13. Bots or sign-up abuse likely: `stop-bots-and-spam`
14. Expecting a crowd: `what-will-it-cost`, `check-page-speed`
15. Going public: `get-found-on-google`
16. No status page: `tell-users-its-down`
17. Big launch: `watch-for-attacks`, `take-security-reports`
18. Just went live: `write-release-notes`

### Run
1. User found a bug: `fix-a-bug`
2. Something down or wrong: `its-broken`
3. Users confused: `watch-users-try`, `check-usability`
4. Too few people find it: `get-found-on-google`
5. Alarms noisy or silent: `set-up-alarms`
6. Next feature waiting: `whats-next`

### Maintain
1. Someone asked for their data or deletion: `handle-data-requests`
2. Last checkup 30+ days ago: `checkup`
3. Security updates waiting: `update-packages`
4. Bill jumped: `watch-my-bill`
5. App got slow: `check-page-speed`
6. Code too hard to change: `test-first` to pin what it does today, then `clean-up-code`
7. Access not reviewed this quarter: `lock-my-accounts`

## Tricky cases

- Lots of code, no finish line: **Plan**. Offer to write `docs/v1.md` from what exists.
- Looks finished, no outside users: **Build** or **Ship**, never Run.
- Prototype built to test demand: still **Idea**. It doesn't become the product without a decision.
- Tickets say Build, nothing merged in weeks: Build, but check the lost signs.
- Two people name different phases: write down both and ask them to agree. The finish line is probably unclear.
- Going backwards is normal. Core screen confuses everyone: Design. Main assumption wrong: Idea or Plan (cut, reshape or stop). Big new area on a live product: Idea or Plan while the product stays in Run. Record the move and why under "Decided".
