# Pull request template

A fill-in template for a pull request (PR: a request to merge your branch into the main code), plus title examples and the words that close tickets.

Terms used below: **Conventional Commits** is a naming pattern for commit titles (`type(scope): description`). A **magic word** is a word like "Closes" that tells the tracker to close or link a ticket when the PR merges. A **rollback** is undoing a change after it went live. A **deprecation note** warns that something will be removed and says what to use instead. The **default branch** is the main branch, usually `main`.

## Contents
- How to use
- Title examples (Conventional Commits)
- The template (copy this)
- Magic words by tracker

## How to use

- If the repo already has a PR template, use that one instead.
- To make this the repo's default, save the template part as `.github/pull_request_template.md` (GitHub) or `.gitlab/merge_request_templates/Default.md` (GitLab). GitHub only offers it once it is merged into the default branch.
- Delete any section that truly does not apply, and say why in one line.
- The Definition of Done is not repeated here. Run the `is-it-done` skill (or the project's own checklist) before merging.

## Title examples (Conventional Commits)

```text
feat(pricing): add labor hours to quote totals
fix(import): stop duplicate part numbers on CSV import
refactor(auth): move session checks into one helper
docs(adr): add ADR-0003 for file storage choice
feat(api)!: remove the old quotes endpoint
```

Pattern: `type(scope): short imperative description`. Add `!` before the colon for a breaking change.

## The template (copy this)

```markdown
## What changed

<!-- Plain English, 1 to 5 bullets. What will someone notice? -->
-

## Why

<!-- The problem or ticket goal. Link a decision record if this follows or creates one. -->

Closes ABC-123
<!-- Use a closing word only if this PR finishes the ticket.
     For partial work use "Ref ABC-123" or "Part of ABC-123" so the ticket stays open. -->

## Review focus

<!-- Where should the reviewer look hardest, and what kind of feedback helps?
     e.g. "Is the rounding in labor.ts right?", "Is this migration safe on a large table?"
     Name anything that needs an expert's eye. -->
-

## How it was tested

<!-- Commands run and what you clicked. Paste short output, not just "it works". -->
- Automated: `<test / lint / typecheck command>` : <result>
- Manual steps:
  1.
  2.

## Screenshots

<!-- Required for any visible change. Use test data; remove personal or customer data. -->

| Before | After |
|---|---|
| | |

## Risk and rollback

- **Risk level:** Low / Medium / High
- **What could break, and who would notice:**
- **Database migration:** None / Yes (<file>), reversible? Yes / No
- **Config or environment changes:** None / <new variable, flag or setting>
- **Rollback plan:** <!-- e.g. revert this PR and redeploy the previous version; migration down steps if any -->

<!-- If anything here can lose data or break callers, add one line starting "**Warning:**" at the top of this section. -->

## Docs

- **Who is affected:** <!-- users, other developers, support, nobody -->
- **Existing docs now wrong:** <!-- list, or "none" -->
- **New docs needed:** <!-- list, or "none" -->
- [ ] Docs changed in this PR if behavior changed (how-to, spec, decision record, CLAUDE.md rule), or not needed because: <reason>
- [ ] If something is removed or changed in a breaking way: a deprecation note says since when and what to use instead.
```

## Magic words by tracker

Trackers change these lists over time, so check the tracker's docs if a link doesn't appear.

| Tracker | Closes on merge | Links only | Where it's read |
|---|---|---|---|
| GitHub Issues | close, closes, closed, fix, fixes, fixed, resolve, resolves, resolved (plus the issue number, e.g. `Closes #42`) | Mentioning `#42` links without closing | PR description or commit message; only for PRs into the default branch |
| GitLab Issues | close, fix, resolve, implement (and their -s, -ed, -ing forms), e.g. `Closes #123` | Mentioning `#123` | MR description or commit messages merged to the default branch |
| Linear | close, fix, resolve, complete, implement (and their -s, -ed, -ing forms) | ref, references, part of, related to, contributes to, towards, updates | PR or MR description (check Linear's docs for commit message support on your integration) |
| Jira and others | Depends on the integration | Usually the issue key alone (e.g. `ABC-123`) links | See the integration's docs |

*See also: GitHub Docs, "Creating a pull request template for your repository", https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/creating-a-pull-request-template-for-your-repository; GitHub Docs, "Linking a pull request to an issue", https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue; GitLab Docs, "Description templates", https://docs.gitlab.com/user/project/description_templates/; Linear Docs, GitLab integration magic words, https://linear.app/docs/gitlab; Conventional Commits 1.0.0, https://www.conventionalcommits.org/en/v1.0.0/; Google Engineering Practices, "Writing good CL descriptions", <https://google.github.io/eng-practices/review/developer/cl-descriptions.html>.*
