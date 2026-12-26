---
name: wrap-up
description: 'Write the commit, PR and closing note. Say "wrap up", "write the PR", "commit message". Use automatically when a branch is ready for review or a ticket is finished.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: full-stack-engineer
  level: advanced
---

# Wrap up

> **In plain English:** Turn a finished change into a short, honest record: what changed, why, how we know it works, how to undo it, and how the code works. Like a mechanic's note on the invoice: what was fixed, which parts were touched, and what to keep an eye on.
>
> **Use it when:** a change is finished and needs a pull request or a ticket closing note.
> **You get:** a PR title, a PR description and a ticket closing comment, as drafts for you to approve.
> **Usually takes:** 10 to 20 minutes
> **Phase:** Build, Ship

**Project rules win.** If the repo has a pull request template, a commit message convention, a changelog rule or a tracker workflow (in `CLAUDE.md`, `CONTRIBUTING.md` or project skills), follow those. Use this skill's templates only for the gaps.

**Project state:** Read the project state first, if the project has one. When done, update it: after the ticket closes, update "Last done" and "Next up". Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

**How to write:** before you write anything people will read, open `../ask-the-crew/references/sound-human.md`. Do its read-back pass on the draft before you hand it over.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- A branch is ready for review, or a pull request needs a description.
- A ticket is about to move to Done and needs a closing comment.
- The user asks "what did we change?" at the end of a session.

Skip it for throwaway spikes (quick experiments) nobody will merge. Whether the work is truly finished is a separate gate: use the `is-it-done` skill for that. This skill only describes the work.

## Workflow

Copy this checklist into the response and tick it off:

```
Wrap-up progress:
- [ ] 1 Gather: diff, commits, ticket, test results, screenshots
- [ ] 2 Find the project's PR template and conventions
- [ ] 3 Title in Conventional Commits style
- [ ] 4 PR description (project template, or references/pull-request-template.md), with a review focus
- [ ] 5 Tracker magic word: closes or only links?
- [ ] 6 Ticket closing comment (references/closing-comment-template.md), with "How this works"; hand-check steps walked once
- [ ] 7 Review in four passes (accuracy, completeness, structure, clarity): check, fix, re-check
- [ ] 8 Hand back; point to is-it-done
- [ ] 9 After the ticket closes: update Last done and Next up in the project state
```

### 1. Gather the facts

Read, don't remember. Use the real sources:

- The diff against the base branch (for example `git diff main...HEAD --stat`, then the full diff) and the commit list.
- The ticket: its goal and acceptance criteria (the checkable statements that say when it's finished).
- Test and check output from this session. If nothing was run, say so. Never write "tested" without evidence.
- Any database migration, config change, new environment variable or feature flag in the diff.
- **Who reads what.** A reviewer reads the PR now. A teammate, tester or project manager reads the closing comment later. Someone months from now, arriving from a search, reads both. None of them was in this session. Plan to spell out abbreviations and internal names on first use, and never lean on "as discussed".

### 2. Find the project's template

Look for a PR template in the places GitHub reads them: `.github/pull_request_template.md`, `docs/pull_request_template.md`, `pull_request_template.md` at the root, or a `PULL_REQUEST_TEMPLATE/` folder. GitLab uses `.gitlab/merge_request_templates/`. If one exists, fill it and keep its headings. If not, use `references/pull-request-template.md`.

### 3. Title

Use Conventional Commits style: `type(scope): description`.

| Type | Use for |
|---|---|
| `feat` | A new capability a user or caller can notice |
| `fix` | A bug fix |
| `refactor` | Code change with no behavior change |
| `docs`, `test`, `chore`, `ci`, `perf`, `build`, `style` | What they say |

- `feat` and `fix` come from the spec itself. The others are a widely used convention. Follow the project's list if it has one.
- Add `!` before the colon for a breaking change (`feat(api)!: remove v1 quotes endpoint`). Explain the break in the description.
- Scope is the area touched (`pricing`, `auth`, `import`).
- Description is short, imperative and specific: "add labor to quote totals", not "updates" or "fix bug".

If the team squash-merges, this title becomes the commit message on the main branch. Make it stand on its own.

### 4. PR description

Keep the original ask and the plan with the finished work (paste or link them), because they say why it was done, and the code never will.

Lead with the point. A reviewer should understand the change from the first three lines. People skim: they read the title and the opening and little else. Anything a reviewer must not miss goes near the top.

| Section | What goes in it |
|---|---|
| What changed | 1 to 5 plain-English bullets. What will someone notice? |
| Why | The problem or ticket goal. Link any decision record (see `save-a-decision`). |
| Review focus | Where you want the reviewer's attention, and what kind of feedback helps ("check the rounding rule in `labor.ts`", "is the migration safe on a big table?"). A clear ask gets a useful review. A bare "please take a look" gets a skim. |
| How it was tested | Commands actually run, with their result, plus manual steps clicked. Paste short output. |
| Screenshots | Before and after for any visible change. Strip personal or customer data first. |
| Known weak spots | What you're not sure about, and what you chose not to do. Reviewers find it anyway; saying it first gets you better help. |
| Risk and rollback | What could break, who would notice, database migration yes or no (and can it be reversed?), how to undo. Anything that can lose data or break callers gets a clear **Warning:** line. Use warnings sparingly so they still stand out. |
| Docs | Which existing docs this change makes wrong, and which new ones it needs (step 7). |
| Tracker link | The magic word line (step 5). |

Delete a section only if it truly does not apply, and say why in one line ("No UI change").

### 5. Magic word: close or only link?

Most trackers read keywords in the PR description and act when it merges.

- **Closing words** (for example `Closes ABC-123`, `Fixes #42`, `Resolves ABC-123`) close the ticket on merge. Use them only when this PR finishes the ticket.
- **Linking words** (for example `Ref ABC-123`, `Part of ABC-123`, `Related to ABC-123`) link without closing. Use them for partial work.
- GitHub only closes issues when the PR targets the default branch. Trackers differ in which words they accept and where (description only, or commit messages too). See `references/pull-request-template.md` for the common lists, and check the project's tracker if unsure.

### 6. Ticket closing comment

The PR is for reviewers. The closing comment is for whoever reads the ticket later (a teammate, a tester, a project manager, future you). Write it in plain English, no jargon, using `references/closing-comment-template.md`:

- **What changed**, in words a non-developer understands.
- **How this works**, so the developer can understand and maintain code Claude wrote. Keep it short (3 to 6 plain sentences, or an `A → B → C` flow):
  - Where it starts: the file or function that runs first, and what triggers it (a button click, a page load, a scheduled job).
  - What happens next, step by step, in plain words.
  - Where data is read or saved.
  - One thing that would break it if someone changed it (a rule, a name, an order of steps).
  - Define any technical term the first time it appears.
- **Files touched**, grouped by area, most important first.
- **What to check by hand**, written as a real procedure:
  - Start with the starting state: which site (preview or production), signed in as which kind of user, what test data must exist.
  - One action per numbered step, so the reader can switch between the steps and the app without losing their place.
  - End with a check: what they should see if it worked. Without it, a tester cannot tell "done" from "silently broken".
  - Walk the steps once yourself against the preview (or have the user do it) before posting. Steps nobody has followed usually have a gap.
- **Follow-ups**: each one gets its own new ticket, linked. Never bury future work in a comment.

### 7. Review pass

Review in separate passes, in this order. Checking everything at once misses things. Fix and re-check until all pass.

**Pass 1, accuracy.**
- [ ] The description matches the **final** diff, not the first plan. Changes made during review are included.
- [ ] Every "tested" claim has evidence from this session.
- [ ] The hand-check steps were walked through once and give the stated result.
- [ ] "How this works" matches the code as written (file names, function names, order of steps).

**Pass 2, completeness.**
- [ ] Migrations, config changes and new environment variables are called out, with a warning line if data or callers are at risk.
- [ ] Docs impact answered: which users are affected, which existing docs are now wrong, what new docs are needed. If behavior changed, the matching docs changed in the same PR (or a ticket exists for it).
- [ ] If something is removed or changed in a way that breaks callers or habits, a deprecation note says since when and what to use instead, before it disappears.
- [ ] No leftover `[TODO]` in the text.
- [ ] Every part of the ticket is built, or the missing part is named near the top in plain words ("Still to build: the limit of 3 bookings").

**Pass 3, structure.**
- [ ] The project's template headings are kept, in order.
- [ ] The title follows the type(scope): description pattern and would make sense in a changelog.
- [ ] Closing word only if the ticket is fully done. Otherwise a linking word.
- [ ] Hand-check steps state the starting state and end with an expected result.

**Pass 4, clarity.**
- [ ] Someone who was not in the session could follow it: abbreviations and internal names explained.
- [ ] One name per thing throughout. No slang or in-jokes. Unnecessary words cut.
- [ ] No secrets, tokens, customer data or personal data in text or screenshots.

### 8. Hand back

Show the title, description and closing comment as drafts. Post or open nothing until the user approves. Then suggest running `is-it-done` before merging, if the project uses it.

### 9. Update the project state

Once the ticket is closed (merged with a closing word, or closed by the user), update the project state (`../ask-the-crew/references/project-state-source.md` says where each piece goes):

- **Last done:** add a line at the top: the date, one plain line on what it delivered, and the ticket link. Keep only the last 3 to 5 items.
- **Next up:** the next 1 to 3 tickets, in order, each with an owner, matching the tracker (or `whats-next`). If it isn't clear, ask the user instead of guessing.
- **Last updated:** today's date (file mode only; a tracker records this itself).

Then the owner's two pages, if the project has them:
- **`docs/plan.html`:** mark the ticket `done`, make the next one `now` (`../plan-the-build/references/plan-page.md`).
- **`docs/how-my-app-works.md`:** change only the lines this ticket touched (`../explain-my-code/references/how-my-app-works-template.md`).

Show the user the changed lines. If the PR only partly finishes the ticket (a linking word), leave "Last done" alone.

## Output

- A PR title and description (project template, or `references/pull-request-template.md`).
- A ticket closing comment from `references/closing-comment-template.md`, including "How this works".
- After the ticket closes, updated "Last done" and "Next up" in the project state.

## Common mistakes

- **"Fix bug" titles and empty descriptions.** The code shows what. Only the description can say why.
- **Describing the plan instead of the result.** Re-read the final diff before writing.
- **"Closes" on partial work.** The ticket closes on merge and the rest is forgotten.
- **"Tested locally" with no detail.** Say what ran and what you clicked.
- **Hand-check steps with no starting point or expected result.** The tester guesses, and "it didn't crash" gets reported as a pass.
- **Writing for yourself.** Internal nicknames and "as discussed" are noise to everyone who wasn't there.
- **Skipping "How this works".** Code nobody on the team understands is code nobody can safely change.
- **Screenshots with real customer data.** Use test data or blur it.
- **Follow-up work as a line in a comment.** Make it a ticket.
- **Duplicating the Definition of Done here.** That checklist lives in `is-it-done`. Link it, don't copy it.
- **Forgetting the project state.** If "Last done" is a month old, the next session starts confused.

## Stays human

Claude drafts; people decide:
- Posting the comment, opening the PR and merging it.
- Whether the work is actually done and the ticket should close.
- The risk level, and whether a risky change ships now or waits.
- Anything sent to a customer about the change.

## Next step

Drafts approved → `is-it-done` before merging. Merged and going live → `ship-it`. Ticket closed → name the **one** next ticket, say this is a good moment to close the session, give the words ("Start ticket <number>."), and stop there. No list of other ideas, no "should I start on it?". No tickets left → `whats-next`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
