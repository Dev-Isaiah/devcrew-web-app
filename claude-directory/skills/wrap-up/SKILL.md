---
name: wrap-up
description: 'Write the commit, PR and closing note. Say "wrap up", "write the PR", "commit message". Use automatically when a branch is ready for review or a ticket is finished. Start this skill first when a request matches.'
---

# Wrap up

Turn a finished change into an honest PR title, PR description and ticket closing comment, or answer "what did we change?" after a session. Project rules win (PR template, commits, changelog, tracker). First read `../ask-the-crew/references/plain-talk.md` and the project state. Teach only when asked or if the project notes say `Teach: on`. Before writing, read `../ask-the-crew/references/sound-human.md`; do its read-back pass on the drafts.

Skip throwaway spikes. Judging whether work is finished belongs to `is-it-done`.

Copy the steps as a checklist and tick them off.

1. **Gather, don't remember.** Full diff against base (`git diff main...HEAD`), commits, ticket goal and acceptance criteria, this session's test output, screenshots, migrations, config, env vars, flags. Nothing run? Say so.
2. **Find the PR template** in `.github/`, `docs/`, the root, `PULL_REQUEST_TEMPLATE/` or `.gitlab/merge_request_templates/`. Keep its headings in order. None: use `references/pull-request-template.md`.
3. **Title:** `type(scope): description`, imperative and specific ("add labor to quote totals"). Types: `feat`, `fix`, `refactor` (no behavior change), `docs`, `test`, `chore` or similar. Breaking: `feat(api)!: ...`, explained in the description. It must stand alone: a squash-merge makes it the commit message.
4. **Description.** Put the point in the first three lines and must-not-miss items, including unbuilt ticket parts, near the top. Link the ask, plan and any decision record (`save-a-decision`). Drop a section only if it doesn't apply, with a one-line reason. Cover:
   - Review focus: where to look, what feedback helps.
   - Tests: commands run, with short output, and what you clicked.
   - Before and after screenshots, weak spots, what you chose not to do.
   - Risk: what could break, who would notice, if the migration is reversible, how to undo. Start with a **Warning:** line only for data loss or broken callers.
   - Docs: who is affected, which are now wrong or needed.
5. **Close or link?** Use a closing word (`Closes ABC-123`) only if this PR finishes the ticket, or the rest gets forgotten. Partial: `Ref` or `Part of`.
   - GitHub and GitLab: close, fix, resolve (or their -s, -d/-ed forms; only GitLab adds -ing forms and implement), in the description or commits, only when merging to the default branch. A bare `#42` links.
   - Linear: GitLab's words plus complete, in the description. These link: ref, part of, related to, contributes to, towards, updates.
   - Jira and others: the key alone usually links. Closing depends on the integration; check its docs.
6. **Closing comment** from `references/closing-comment-template.md`, for non-developers, to post at merge. Never skip "How this works": the developer must maintain this code. Before posting, you or the user walk the hand-checks once on the preview and get the stated result. Each follow-up gets its own linked ticket.
7. **Review in four separate passes, in order.** Fix and re-check until all pass.
   - **Accuracy:** matches the final diff, not the plan. Every "tested" has evidence from this session. "How this works" matches the code's names and order.
   - **Completeness:** migrations, config and env vars called out. Docs changed here or ticketed. Anything that breaks callers or habits first gets a deprecation note: since when, what to use instead. No `[TODO]`.
   - **Structure:** headings, title pattern, closing word, hand-checks with a starting state and expected result (or testers miss silent breakage).
   - **Clarity:** an outsider can follow it. Abbreviations and internal names explained, one name per thing, no slang, no "as discussed". No secrets, tokens, customer or personal data in text or screenshots.
8. **Hand back drafts.** Post, open or merge nothing until the user approves. Suggest `is-it-done` before merging.
9. **After the ticket closes**, update the project state and show the changed lines. Partial PR: leave "Last done" alone.
   - **Last done:** date, one plain line, ticket link. Newest first, keep 3 to 5.
   - **Next up:** 1 to 3 tickets in order, with owners, matching the tracker or `whats-next`. Unclear: ask.
   - **Last updated:** today (file mode only).
   - If present, `docs/plan.html`: this ticket `done`, next `now` (`../plan-the-build/references/plan-page.md`); and `docs/how-my-app-works.md`: only lines this ticket touched (`../explain-my-code/references/how-my-app-works-template.md`).

**Theirs to decide:** whether the ticket is done and closes; risk level; shipping a risky change now; anything sent to customers.

**Next:** going live: `ship-it`. Ticket closed: name the one next ticket, suggest closing the session, give the words ("Start ticket <number>.") and stop. No other ideas, no "should I start on it?". No tickets left: `whats-next`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
