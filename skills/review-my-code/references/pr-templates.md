# PR templates

Starting points for `.github/PULL_REQUEST_TEMPLATE/`. Copy one file per kind, then trim to fit the project. Delete any section that doesn't apply rather than writing "N/A".

## feature.md

```markdown
## What is it?
One or two sentences.

## Why now?
The reason, copied from the ticket (a link alone makes the reviewer go look).

## How does it work?
1.
2.
3.

## Done when
The ticket's "done when" list, copied here.

## How to check it
Steps a reviewer can follow, plus a screenshot or preview link if it shows on screen.

## Options we skipped
What else we considered and why not.

## Could it break something?
What else it touches, and what you did about it.

- [ ] Ticket linked
- [ ] Tests added for the new logic
- [ ] Docs updated (or not needed)
```

## bug-fix.md

```markdown
## What was wrong?
One or two sentences.

## How to make it happen
1.
2.
3.

## Root cause
What actually caused it, and how you found it.

## The fix
One sentence, then why it solves the problem (not just the symptom).

## How it was tested
Including the test that fails without this fix.

## What else it could affect
Other screens, data or users touched by this change, and the risk of new bugs.

- [ ] Ticket linked
- [ ] Checked locally that the bug is gone
- [ ] Test added that would have caught it
- [ ] Docs updated (if behavior changed)
```

## docs.md

```markdown
## What changes in the docs?
One or two sentences.

## Why?

## Pages affected

## Before and after
Screenshots if the look changed.

- [ ] Spelling checked
- [ ] Every link works
- [ ] Matches how the app works today
```
