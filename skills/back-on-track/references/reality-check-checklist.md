# Reality check checklist

The point: find out what the project actually is today, by running it. A ticket marked "done" is a claim. A screen that works when you click through it is evidence. Mark each item **works**, **partly** (say what's missing), **broken**, **not built**, or **unverified** (couldn't check; say why and who can).

## A. Can it even start?
- [ ] Fresh clone (or clean checkout of the main branch) on a machine or folder that has never run it.
- [ ] Follow the README exactly. Note every step that was missing, wrong, or needed a guess.
- [ ] Install dependencies. Note errors and warnings that block.
- [ ] Environment variables: is there an `.env.example`? Which names are needed? (Never print or copy real secret values.)
- [ ] Start the app locally. Does it load?
- [ ] Run the project's check command (tests, linter, type check). Record pass/fail counts.

## B. Code and branches
- [ ] Main branch: last commit date and what it was.
- [ ] Open branches: name, last commit date, what it was for, merged or not.
- [ ] Open pull requests: what, how old, blocked on what.
- [ ] Uncommitted work anyone has locally (ask the humans).
- [ ] Anything in the code that the tracker doesn't mention (features built off-plan).

## C. Deployed version (if any)
- [ ] Is there a live or preview URL? Does it load?
- [ ] Which commit is deployed? Does it match main?
- [ ] Any errors in the hosting dashboard or logs from the last week? (Read-only. Don't change anything.)
- [ ] Is there real user data in it? If yes, be careful: look, don't touch.

## D. Walk the product like a user
For each item on the v1 finish line (`docs/v1.md`), and each feature the tracker says is done:
- [ ] Start from a realistic state (new user, empty account, then an account with some data).
- [ ] Do the thing. Record: works / partly / broken / not built.
- [ ] Try one "what if it goes wrong" case (bad input, empty list, no permission, refresh mid-way).
- [ ] If Claude can't do it (needs a phone, email inbox, real payment, login it doesn't have): mark unverified, and ask a named person to try it with these exact steps.

## E. Documents vs reality
- [ ] `docs/v1.md`: exists? Finish line still describes what you're building?
- [ ] Project state (tracker or file, see the ask-the-crew skill's `references/project-state-source.md`): last updated when? Which parts are now false?
- [ ] `docs/decisions/`: decisions recorded but never carried out? Decisions made in chat but never recorded?
- [ ] `CLAUDE.md`: has the DevCrew block? Any rules that contradict how the project now works?

## F. Tracker vs reality
- [ ] "Done" tickets whose feature is broken or partly works in section D.
- [ ] "In progress" tickets with no matching branch or commit.
- [ ] Branches or commits with no matching ticket.
- [ ] Count: open tickets, in progress, stale (2+ weeks untouched), no owner, rolled over 2+ times.

## G. People
- [ ] Ask each person: what are you working on, what's blocking you, what do you think "done" means for v1? (Different answers to the last question are the most important finding.)
- [ ] Real hours each person has for the next 2 weeks.

## Summary to write

```
Works: <list>
Partly: <item: what's missing>
Broken: <item: what happens>
Not built: <list>
Unverified: <item: who will check, how>
Biggest surprise: <one line>
Setup gaps found: <missing README steps, etc.>
```
