---
name: review-my-code
description: 'Review a change like a careful senior developer. Say "review my code", "check what the AI wrote". Use automatically before merging any pull request, or after an AI writes a chunk of code.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: full-stack-engineer
  level: intermediate
---

# Review my code

> **In plain English:** A second pair of eyes before code goes into the working version. Like a friend reading your essay before you hand it in: they catch what you can't see because you wrote it.
>
> **Use it when:** a pull request is ready, or an AI just wrote code you're about to keep.
> **You get:** a short, ranked review and a verdict: merge, fix first, or split.
> **Usually takes:** 10 to 30 minutes.
> **Phase:** Build

**Project rules win.** The project's code rules (`set-code-rules`), lint and formatter settle style. Don't comment on what a tool already checks.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Workflow

```
Review progress:
- [ ] 1 Read the ticket and the PR description first
- [ ] 2 Checked size (split if too big)
- [ ] 3 Checked the automatic checks passed
- [ ] 4 Walked the review questions
- [ ] 5 Sent deeper checks to the right skill
- [ ] 6 Wrote ranked comments and a verdict
```

### 1. Know what it's for

Read the ticket and the PR description before the code. No description? Ask for one (`wrap-up`). You can't judge "does it work" without knowing what "work" means.

A good title says **what**, in under 80 characters, starting with the kind of change: `fix: misplaced decimal point miscalculates invoice subtotal`, not `bug fix for invoice issue` or `fix issue #1462`. Use `feat:`, `fix:`, `docs:`, `chore:` (upkeep like package bumps) or `breaking:`. Put ticket links in the description, not the title: ticket numbers change, titles stay.

The description says **why**. What it needs depends on the kind:

| Title starts with | Description should have |
|---|---|
| `feat:` | Why, the use cases, how it was tested, a screenshot or preview link if it shows on screen, docs |
| `fix:` | Why, ticket link, how to make the bug happen, the root cause, the fix, before and after, steps to check the fix, what else it could affect (regression risk) |
| `docs:` | Why, ticket link, preview |
| `chore:` | Why |
| `breaking:` | Why, how it was tested, what else is affected, dates, the steps users or other code must take to move over |

"How to check it" steps are gold for screen changes: "Go to the cart, enter code HALFOFF, click Apply, see the warning". If the reviewer can't follow them, something is wrong. "Bug fix" alone is not a description. If a decision changes during review, the author updates the description so the history stays true.

Built it together (paired, or several people at one screen)? The PR still needs a description, because the talk leaves no record. Add two lines while you work: **options we skipped and why** ("considered X, but it can't do Y"), and **things to watch** (deploy order, a feature flag that must stay off, a follow-up PR).

**Save the descriptions as templates.** Put a PR template in `.github/pull_request_template.md` with these headings, so every PR starts with the right questions. It works once it's merged into the main branch. For one template per kind of change, put them in `.github/PULL_REQUEST_TEMPLATE/` and pick one by adding `?template=bug_fix.md` to the new-PR link; with a single template, write the kinds as sections and delete the ones that don't apply. Starting templates for a feature, a bug fix and a docs change are in `references/pr-templates.md`.

Not ready yet? Open it as a **draft** pull request. Reviewers skip drafts, and a draft is also a fine way to ask "am I on the right track?" early.

Know which kind of change it is, because each needs a different focus:

| Kind | Focus on |
|---|---|
| Brand-new code | Matches the agreed design; every endpoint has a test; has an owner (`CODEOWNERS`); runs in CI |
| Change to existing behavior or speed | Tests updated for the new behavior; speed changes come with a before and after number |
| Bug fix or rollback | Only the fix, plus a test that fails without it. A rollback still gets a (quick) review |
| Generated or project-wide change (rename, upgrade, codemod) | Comment only on what is specific to your code, not on the tool that made it |

### 2. Size

Aim for about 200 changed lines (Google's guide for "small"); over 400 is a warning sign, 500 is the hard ceiling, and under 20 files. It should be reviewable in 30 minutes. Bigger PRs tend to get fewer comments per line, because the reviewer gives up, not because the code is better. A bug fix fixes only that bug, plus a test that would have caught it.

Bigger? Verdict is **split it**, and say where:

| Split by | Example |
|---|---|
| Clear "done when" lines | Sorting in one PR, filtering in another |
| Screen apart from logic | Ship the component behind an admin-only page first, then wire it up |
| Feature flag | Merge slices switched off, turn on when all are in |
| Pieces, then the joining | Model, then view, then the endpoint that connects them |
| Tidy-up apart from feature | One refactor PR, then the feature PR |

If commits were small, the author can copy some onto a new branch (`git cherry-pick`) to make smaller PRs. Too late to split? Ask the author for a reading guide: where to start, what matters most, what's safe to skim. Better still, split during planning (`plan-the-build`): a big ticket makes a big PR.

### 3. Robots first

Tests, lint, type check and build must pass before a human (or Claude) reads it. If they fail, stop and say which one, with the real error.

Problems come in three piles:

| Pile | Examples | Where it should be caught |
|---|---|---|
| Obvious | Leftover TODOs, typos, unused variables, commented-out code, `console.log`, lint, style | Tools, before the PR. If a human keeps catching the same one (3 times), add a lint rule |
| Expected | Readability, complexity, naming, security, speed, edge cases, too little logging, two ways of doing one thing, rebuilding what a library already does, missing tests | This review |
| Tough | Wrong overall approach, solves the wrong problem, misses the "done when" list, brings in a new library nobody agreed on, PR too big | Planning, before code. Found here, they mean rework or knowingly taking on debt |

**Gate checks worth adding** (they turn the PR red on their own): formatter, linter, type check, tests, a secrets scan, and test coverage not dropping. If a secret ever reaches a PR, **change (rotate) the key at the provider**. Deleting it from the history is not enough, because copies and forks may already have it.

### 4. The review questions

Read the full checklist in `references/review-checklist.md`. The short version:

| Question | Why |
|---|---|
| Is this change needed? Could some of it be deleted? | The best changes are often deletions |
| Does it do what the ticket asks, and only that? | Extra "while I was in there" changes hide bugs |
| Is the new behavior tested, and would the tests fail if it broke? | Untested code is a guess |
| Can it be undone on its own? | Small, separate changes roll back cleanly |
| Would a new teammate understand it in 6 months? | Code is read far more than it's written |
| Does it follow the project's existing patterns? | Two ways of doing one thing doubles the bugs |
| Any secrets, debug logs or commented-out code left in? | They leak or rot |

**Reviews catch what tests can't.** Tests check the code does what it says; a reviewer checks it says the right thing (right code, wrong cache; right query, wrong customer). Look for that kind of "makes sense here?" problem; leave the rest to the robots.

**Paired or mobbed on it?** Still review, but shorter. The people who built it together tend to agree with each other and look only at the task in front of them. A fresh reader (or Claude, if you both paired) checks the key decisions, how it fits the rest of the codebase, the project's patterns, and one more edge case.

**Judge it, don't rewrite it.** If the author's way works and is as clear as yours, accept their way. Suggest another way only when it is clearly easier to understand or works better (faster, safer). Approve a change that makes the code better, even if it isn't perfect.

**Questions about understanding always count.** If you, the reviewer, can't follow it, future readers won't either. That doesn't mean the logic must change, but it does mean clearer names, structure or a comment.

**The two-read test:** if a reader can't follow a piece after two reads, it isn't a matter of taste. Ask for a split or a better name.

**Before suggesting anything, ask yourself why**. Can't explain why in one sentence? Drop it. Good idea but outside this change? Open a ticket instead of growing the PR.

**Reviewing AI-written code:** read it as carefully as a stranger's. Check it calls functions and packages that really exist, didn't change files it wasn't asked to, didn't delete or weaken tests, and didn't invent a new way of doing something the project already does. AI changes tend to be longer than they need to be, so ask "what could go?" first. Then ask "what happens when this is missing or empty?": quietly treating a missing value as "all" or "zero" is its most costly kind of mistake.

**AI as a reviewer (including Claude):** a good tireless first pass. It's consistent, catches small smells and writes PR summaries. It also misses context (a PR meant to merge only after a big event, a slower function kept on purpose because it's clearer), flags false problems, misses real ones, and can make things up. Rules:
- A human checks every AI finding before passing it on, and still does their own read.
- Build trust in steps: at first, AI findings never block a merge. Let them block only after the AI has been right most of the time (about 90%) on your code.
- Watch for slipping into "the AI checked it". That's rubber-stamping with extra steps.
- Before adding an AI review tool, check whether it trains on your code and whether you can opt out.

**Review in short bursts:** 25 to 45 minutes, never past 60. Focus drops after that.

**You own what you approve.** If it breaks after your quick LGTM, "the tester should have caught it" isn't true. Asked to review code you don't know? Don't pass it on; read it, write down questions, and ask the author. That's how knowledge spreads.

### 5. Hand off the deep checks

Don't redo specialist reviews. Flag and route:

| If the change touches | Also run |
|---|---|
| Login, permissions, user input, secrets, payments | `security-check` |
| Tables, migrations, saving data | `check-database` |
| Screens and components | `check-frontend-code` |
| Calls to an AI model | `guard-my-ai` |

### 6. Write useful comments

Read the whole change, then send **all** your comments in one go. Drip-feeding new points after the author fixed the first batch is the most annoying thing a reviewer can do.

Each comment:
- **Label at the start**, so the author knows at a glance if it blocks:

  | Label | Means | Blocks merge? |
  |---|---|---|
  | must fix | Wrong, unsafe, or breaks the ticket | Yes |
  | needs rework | Big change; talk it through first | Yes |
  | align | Works, but breaks the project's agreed rules (link the rule) | Yes |
  | should fix | Clear improvement; author may skip with a reason the reviewer accepts | Usually |
  | question | Not sure it's a problem; asking | No, until answered |
  | later | Good idea for a future PR; make a ticket | No |
  | nitpick | Pure taste. Try not to leave these at all | Never |
  | praise | Something genuinely well done | No |

- **Request, reason, result:** what to change (use an action word: rename, move, remove, split), why (link the project rule or show a number when you can), and what done looks like. Name the file and line, and highlight only the lines you mean.
- **Say "we", and ask instead of ordering.** "Can we move this to its own file?" reads very differently from "You should move this".
- About the code, never the person. "This query runs once per row", not "you wrote a slow query".
- Every "no" names a way to "yes". A comment that only says it's wrong leaves the author stuck.
- Say what's good, too, when something is genuinely well done.

Verdict, in one line at the top: **Merge**, **Fix first** (list the must fixes), or **Split it** (say how).

If the same point goes back and forth twice (or a PR has a long pile of comments), or your questions take longer to write than to ask, stop commenting and talk it through. Leave a note on the PR first ("talking this through with you directly"), then write the outcome after. If the talk shows a big rework is needed, close the PR and open a fresh one; the history stays readable. Aim for a middle ground both of you find clear (combine the best of both, or rewrite it together). Still stuck? Ask a third person; the version most of the team (and future readers) finds clearest wins.

**Speed:** first feedback within one working day. Can't review it in time? Say "seen it, will review by ..." so the author isn't left guessing. A reminder after 24 hours with no review, or 24 hours with comments not answered, keeps PRs from going stale (a scheduled GitHub Action or a team habit).

**One reviewer is enough** for most changes. The first approval adds the most; each extra reviewer adds less and slows things down. If you do add a second, give them a different job (for example, one checks security).

**When you're the author:** be your own first reviewer. Take a short break, then read your diff as if a stranger wrote it: did lint and tests run, does it meet the "done when" list, are only related files in it, any question you'd ask? Could someone review it while you're on vacation without messaging you? Self-approving is off limits, except in an emergency your team planned for ahead (`its-broken`). Solo? Have Claude review it, then do your own read after a break. Treat every comment as a to-do: fix it, or reply with why not. Don't mark a comment resolved until both sides have had their say. You are not your code.

## Common mistakes

- **Rubber-stamping.** "LGTM" on a diff nobody read.
- **Nitpicking style a formatter could fix.** Automate it instead (`set-code-rules`).
- **Debating the design in the review.** Design gets decided before the code (`save-a-decision`).
- **Trusting AI code because it runs.** Running isn't the same as right.
- **Review creep.** Asking for extra features in the review. Make a ticket.
- **Comments with no reason** ("this could be better"). The author has to ask why, and a day is lost.
- **Piecemeal reviews.** New points every round.
- **Vague titles.** "fix issue #1462" makes the reviewer go look it up.
- **One senior person reviews everything.** It becomes the bottleneck. Anyone on the team should be able to approve, backed by tests, CI and easy rollback.
- **Treating AI review as the review.**
- **Buddy approvals.** A friend approves anything in chat ("quick approve?") without opening the diff. Same as rubber-stamping.
- **Pushing new commits while someone is reviewing.** The reviewer is reading a moving target. Say "pausing changes" or wait for the review to finish.
- **A review process so heavy people route around it.** Many manual steps or one person who must approve everything. Cut steps and automate them instead.

## Stays human

- The final merge decision, even if Claude reviewed it.
- Accepting a known risk to merge anyway (write it on the PR).

## Next step

- Fixes needed → back to the author, then review again. Approved → merge, then `save-my-work` step 6. Two people → agree who reviews what, and how fast.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
