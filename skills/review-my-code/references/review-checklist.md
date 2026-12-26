# Review checklist

The full list behind `review-my-code`. Skip lines that don't apply. Each line is a yes/no.

## Before reading code
- [ ] There is a ticket or a clear PR description saying what the change is for
- [ ] Title says what, under 80 characters, starts with feat:/fix:/docs:/chore:/breaking:
- [ ] Description says why; fix has before/after and check steps; breaking has affected code and move-over steps
- [ ] Ticket linked in the description, not the title
- [ ] Not a draft (drafts aren't ready to review)
- [ ] About 200 changed lines, under 400, never over 500; under 20 files (or there's a good reason, like generated files)
- [ ] Author read their own diff first, after a break
- [ ] Tests, lint, type check and build pass
- [ ] Secrets scan passes and coverage didn't drop (if the project checks these)

## Purpose
- [ ] The change is needed; nothing in it could simply be deleted
- [ ] It does what the ticket asks
- [ ] It does nothing the ticket didn't ask (no hidden extras)
- [ ] A bug fix also adds a test that fails without the fix

## Correctness
- [ ] Empty, missing and wrong inputs are handled
- [ ] Errors are shown or logged, never silently swallowed
- [ ] Nothing assumes the network, a service or the database always works
- [ ] Money, dates and time zones are handled the project's way
- [ ] Rare-but-possible cases considered (edge cases)
- [ ] Enough logging to tell, later, that it went wrong and why
- [ ] Doesn't rebuild something the project or an existing library already does
- [ ] Doesn't use an approach the project has moved away from
- [ ] Nothing that looks like a hack without an explanation

- [ ] Works on every place it runs (browsers, phone sizes, operating systems) the project supports
- [ ] Doesn't waste resources (no queries in a loop, no file or connection left open)
- [ ] Will still work with 10x the users or data (or that's a known, written limit)
- [ ] Docs or comments updated if behavior changed

## Tests
- [ ] New behavior has tests
- [ ] The tests would fail if the behavior broke (not just "it runs")
- [ ] No test was deleted, skipped or loosened without a reason in the PR

## Readability
- [ ] Names say what things are and do
- [ ] Functions do one job
- [ ] Comments explain why, not what
- [ ] Follows the project's existing patterns and folder layout

## Safety
- [ ] No secrets, keys or tokens in code or logs
- [ ] No leftover debug prints or commented-out code
- [ ] Can be rolled back on its own (or there's a written plan)
- [ ] Deep checks routed: security-check, check-database, check-frontend-code, guard-my-ai

## AI-written code
- [ ] Every function, package and API it calls really exists (open the docs or the file)
- [ ] It only changed files related to the task
- [ ] It didn't duplicate something the project already has
- [ ] A person read every line before approving
- [ ] AI review findings were checked by a person before being passed on
- [ ] AI findings only block merges if the team agreed the tool has earned that

## Kind of change
- [ ] New code: matches the agreed design, every endpoint tested, has an owner, runs in CI
- [ ] Behavior or speed change: tests updated; before and after numbers for speed
- [ ] Bug fix or rollback: only the fix, plus a failing-without-it test

## Comments
- [ ] Every suggestion has a reason I can say in one sentence (else drop it or make a ticket)
- [ ] All comments sent in one pass, not drip-fed
- [ ] Each starts with a label and names file and line
- [ ] Each change request says what, why and what done looks like
- [ ] Says "we", asks rather than orders, about the code not the person
- [ ] At least one genuine praise if something earned it
- [ ] First feedback within one working day
- [ ] Reviewed in a focused burst (under an hour)
- [ ] Same point argued twice? Talked it through, noted the outcome on the PR

## Comment labels
- **must fix / needs rework / align:** block the merge.
- **should fix:** fix now unless the author gives a reason the reviewer accepts.
- **question:** answer before merging.
- **later:** good idea for another PR; open a ticket.
- **nitpick:** taste only; never blocks. Better yet, don't leave it.
- **praise:** say what's genuinely good.
