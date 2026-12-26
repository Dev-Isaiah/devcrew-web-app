# Phase signals: how to tell where a project is

Judge from evidence (files, commits, tickets, users), not from what the project state claims. If the project state says "Build" but there are no tickets and no commits for a month, the evidence wins, and you flag the gap.

The seven phases borrow loosely from the GOV.UK service phases (discovery, alpha, beta, live, retirement), squeezed down for a small team building a product from scratch.

## How to read this table

For each phase: the signals that put you there, the "exit test" (what must be true to move on), and the usual next skill. A project usually shows signals from two neighbouring phases. Pick the earliest phase whose exit test is **not** met yet.

| Phase | Signals you're here | Exit test (move on when...) | Usual next skill |
|---|---|---|---|
| **Idea** | No `docs/v1.md`. Talk is about whether and for whom. Maybe a throwaway prototype. No tracker project yet. | The team agrees the problem is real, knows who it's for, and has an appetite (how much time it's worth). | `test-my-idea`, `talk-to-users`, `explain-my-idea` |
| **Plan** | v1 idea agreed, but: no finish line written, no milestones, tickets lack "how we'll know it works" checks, no stack decision, or no project state. | `docs/v1.md` has a 5 to 8 item finish line; the first milestone has tickets with acceptance criteria; the stack is decided and recorded. | `new-project`, `pick-my-stack`, `plan-the-build` |
| **Design** | Tickets exist, but the next ones need screens nobody has sketched or tables nobody has designed. Questions like "what does this page show when it's empty?" | The screens for the current milestone have a flow; the app has a map and a theme; new tables are designed and reviewed. | `plan-screens`, `pick-colors-and-fonts`, `check-database`, `add-a-table` |
| **Build** | An active milestone with a date. Tickets moving through in progress and done. Commits and pull requests most days. No real users yet (or: a new feature on a live product). | Every item on the milestone's finish line is checked by someone actually using it. | `whats-next`, `test-first`, `is-it-done`, `wrap-up` |
| **Ship** | Finish line nearly met. Talk of deploy, domain, "going live", first users, environment variables, launch date. | Released to real users with a rollback plan, monitoring on, and a backup that has actually been restored once. | `ship-it`, `set-up-alarms`, `test-backups` |
| **Run** | Real people use it. Support emails, bug reports from users, uptime alerts, questions about usage. | Not an exit as such: you stay here while it's live. New features loop back to Plan/Build. | `its-broken`, `fix-a-bug`, `checkup`, `watch-users-try` |
| **Maintain** | Live and stable. Work is mostly upkeep: dependency updates, tech debt, a monthly checkup, retiring features nobody uses. | Not an exit: runs alongside Run. | `checkup`, `update-packages`, `clean-up-code`, `watch-my-bill` |

## What to run, in order

Find the phase. Walk down. The first line that is true and **not done yet** wins. Look for proof in the project before you call something done. "Must" lines come before "when it fits" lines.

### Idea
1. Not sure who has this problem → `talk-to-users`
2. Not sure it's worth building → `test-my-idea`
3. A big bet, or others must agree → `explain-my-idea`

### Plan
1. No v1 finish line → `new-project`
2. Tools not picked → `what-matters-most`, then `pick-my-stack`
3. Login, money, personal data or more than one kind of user → `plan-permissions`, then `what-could-go-wrong`, `legal-check`
4. Owner accounts have no second login step → `lock-my-accounts`
5. Many parts or services → `draw-the-app`, `plan-the-api`
6. No tickets with checks → `plan-the-build`
7. No setup steps, folders or code rules → `write-the-readme`, `organize-the-code`, `set-code-rules`

### Design
1. Next screens not planned → `plan-screens`
2. No theme → `pick-colors-and-fonts`
3. Unsure it makes sense to people → `make-a-mockup`, then `watch-users-try`
4. New data to store → `add-a-table`; tables exist but unchecked → `check-database`

### Build
**Must, once per project**
1. Code not saved in Git → `save-my-work`; no GitHub copy, or its settings never checked → `set-up-github`
2. Keys in the code or no plan for them → `hide-my-keys`
3. Safety guards off → `lock-it-down`
4. No tests on risky logic (money, permissions) → `test-first`
5. Tests don't run by themselves → `run-tests-automatically`

**The next ticket needs...**
6. Accounts → `add-login`
7. AI → `add-an-ai-feature`, then `guard-my-ai`
8. An outside service → `connect-a-service`
9. Anything else → `pick-a-skill.md`

**Work just finished**
10. A bug was reported → `fix-a-bug`
11. A change is ready → `review-my-code`, plus `security-check` if it touches login, money, uploads or customer data
12. A ticket is finished → `is-it-done`, then `wrap-up`
13. Screens finished → `check-accessibility`, `try-to-break-it`

**Otherwise**
14. New cycle → `plan-the-build`
15. Nothing above → `whats-next`

### Ship
**Must, before the first real users**
1. Test and live copies share data → `set-up-environments`
2. Security not checked → `security-check`, then `check-my-login` if there's login
3. Restoring a backup was never tried → `test-backups`
4. Nobody would notice if it broke → `set-up-alarms`
5. No spending alerts → `watch-my-bill`
6. Users can't reach you → put an email address or a contact form where they can find it (`build-a-form`)
7. Personal data, but no terms or privacy page → `legal-check`
8. App sends email → `set-up-email-sending`
9. Screens never tried on a phone and a computer, or only in one browser → `fit-every-screen`
10. All of the above done → `ship-it`

**When it fits**
11. No custom domain → `connect-my-domain`; browser safety settings missing → `add-security-headers`
12. Deploys are by hand → `deploy-automatically`
13. Bots or sign-up abuse likely → `stop-bots-and-spam`
14. Expecting a crowd → `what-will-it-cost`, `check-page-speed`
15. Going public → `get-found-on-google`
16. No status page → `tell-users-its-down`
17. Extra safety for a big launch → `watch-for-attacks`, `take-security-reports`
18. Just went live → `write-release-notes`

### Run
1. A user found a bug → `fix-a-bug`
2. Something is down or wrong → `its-broken`
3. Users seem confused → `watch-users-try`, `check-usability`
4. Too few people find it → `get-found-on-google`
5. Alarms too noisy, or silent → `set-up-alarms`
6. The next feature is waiting → `whats-next`

### Maintain
1. Someone asked for their data or to be deleted → `handle-data-requests`
2. Last checkup 30+ days ago → `checkup`
3. Security updates waiting → `update-packages`
4. Bill jumped → `watch-my-bill`
5. App got slow → `check-page-speed`
6. Code too hard to change → `test-first` to pin what it does today, then `clean-up-code`
7. Access not reviewed this quarter → `lock-my-accounts`

## Evidence to check, fastest first

1. **Project state** (tracker or file, see `project-state-source.md`): phase, milestone, last updated date. Older than two weeks means "verify everything".
2. **`docs/v1.md`:** exists? Has a finish line? A not-doing list? An appetite?
3. **Tracker:** an active milestone with a date? Tickets with acceptance criteria? What's in progress, blocked, overdue?
4. **Repo:** any code? Last commit date? A README that says how to run it? A deploy config (for example `vercel.json`) or a production URL?
5. **Users:** support inbox, analytics, error alerts, anyone outside the team logging in?

## Tricky cases

| Situation | Call it |
|---|---|
| Lots of code, but no v1 finish line was ever written | **Plan** (for an existing project). The code is real, but nobody can say when it's done. Offer to write `docs/v1.md` from what exists. |
| A finished-looking app, but nobody outside the team has used it | **Build** or **Ship**, never Run. Run needs real users. |
| Live product, team building a new feature | **Run (product) / Build (current milestone)**. Route by the milestone unless something live is on fire. |
| Prototype built during Idea to test demand | Still **Idea**. Prototype code is expected to be thrown away. Don't let it quietly become the product without a decision. |
| Tickets say Build, but nothing has merged in weeks | Phase is Build, but check the "lost" signs in `SKILL.md` step 5. Likely `back-on-track`. |
| Two people describe different phases | Write down both views and ask them to agree. Disagreement here usually means the v1 finish line is unclear. |

## When phases go backwards

Going back is normal, not failure. Examples:
- User testing shows the core screen confuses everyone → back to **Design**.
- Mid-build, it turns out the main assumption was wrong → back to **Idea** or **Plan** (cut, reshape, or stop).
- A live product gets a big new area of work → that work starts at **Idea** or **Plan** while the product stays in **Run**.

Record the move (and why) under "Decided" in the project state (`project-state-source.md` says where).
