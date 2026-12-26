# Track work on GitHub, free

Everything here works on free accounts, for private repos too. Use it only if GitHub is the one place this project tracks work (`../ask-the-crew/references/project-state-source.md`). Already on Linear or something else? Stay there.

## Where things go

| It is | Put it in |
|---|---|
| Something to do or fix | An **issue** |
| A question or an idea still being talked about | A **discussion** |
| A change to the code | A **pull request** that names the issue it closes |

## A good issue

- **Title** says the problem or the result: "Booking twice at the same time is allowed", not "bug".
- **A bug:** steps to make it happen, what you expected, what happened, where (page, browser), a screenshot with private details covered.
- **A task:** why it matters, then a tick list of how we'll know it works.
- One issue, one thing. Bigger than about a day? Make it a parent and add **sub-issues**.
- One job waits on another? Mark it **blocked by** the other one, on the issue.
- Never paste keys, customer names or real emails, even in a private repo.

## Labels and milestones

Start with GitHub's own labels and delete the ones you don't use. Four or five is plenty: `bug`, `feature`, `docs`, `later`, and `emergency`. Issue **types** (bug, feature, task) do the same job for the first two; use one or the other.

A **milestone** is a named goal with a date, and it shows how much is done. One open milestone at a time.

## A board (Projects)

**Your profile → Projects → New project → Board**, then link it to the repo. Columns: Todo, In progress, Done. Turn on the built-in automations: new issues are added, and closed ones move to Done. At most one card in progress per person. A board for fewer than about ten issues is more work than the list.

## Tie the code to the work

- Start from the issue: `gh issue develop <number> --checkout` makes a branch linked to it.
- In the pull request description write `Closes #12`. It closes the issue when the pull request merges.
  - Only works when merging into the default branch.
  - Several? Repeat the word: `Closes #12, closes #15`.
  - Only part of it? Write `Part of #12` instead.
- Typing `#12` anywhere links to that issue. `owner/repo#12` links to another project.

## Forms, so nothing gets left out

`.github/pull_request_template.md`:

```markdown
## What changed

## Why
Closes #

## How I checked it

## How to undo it
```

`.github/ISSUE_TEMPLATE/bug.yml`:

```yaml
name: Something is broken
description: Tell us what went wrong
labels: [bug]
body:
  - type: textarea
    id: steps
    attributes:
      label: What did you do, step by step?
    validations:
      required: true
  - type: textarea
    id: expected
    attributes:
      label: What did you expect?
    validations:
      required: true
  - type: textarea
    id: actual
    attributes:
      label: What happened instead?
      description: Add a screenshot if you can. Cover any private details first.
    validations:
      required: true
```

Security problems don't belong in a public issue. Point people to `SECURITY.md` (`take-security-reports`).

## Quiet the noise

**Watch → Participating and @mentions** on repos you only look at now and then. Unsubscribe from a single thread at the bottom of its page. Turn on email only for what you'd act on: failed checks on your own work, review requests and security alerts.
