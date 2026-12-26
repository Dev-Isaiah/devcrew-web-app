---
name: fix-a-bug
description: 'Find the real cause of a bug and fix it for good. Say "fix this bug", "it doesn''t work", "why is this happening". Use when something is wrong but not a production emergency.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: full-stack-engineer
  level: intermediate
---

# Fix a bug

> **In plain English:** Don't guess. Make the bug happen on purpose, look at what's really going on, narrow it down until there's only one place it can be, fix that, and prove the fix is what made it go away. It's how a good mechanic works: they don't replace parts until the noise stops, they find the loose bolt.
>
> **Use it when:** something is wrong and you need the real cause, not a patch.
> **You get:** the cause in one sentence, a fix, a test that fails without the fix and passes with it, and a short bug log.
> **Usually takes:** minutes for an easy one; plan an hour for an intermittent one.
> **Phase:** Build, Run, Maintain

**Live outage?** If production is down, data is exposed or users are being hurt right now, run `its-broken` first: limit the damage, then come back here to find the cause.

**Project rules win.** If the project's `CLAUDE.md` or docs name a debugging process, log format, tracker or check command, follow those. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`. If the bug is in a tracker, update it there.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Who does what

Quality catches bugs (`try-to-break-it`, failing tests, user reports). Engineering fixes them here. A bug report with steps, expected, actual and evidence is the input; if it's missing those, get them first.

## Workflow

Copy this checklist into the response and tick it off. Keep a bug log as you go (`references/bug-log-template.md`):

```
Bug fix progress:
- [ ] 1. Understand the part of the system involved
- [ ] 2. Make it fail on purpose, from a known start
- [ ] 3. Look: get real details (logs, network, values), don't guess
- [ ] 4. Narrow it down by halves until one place is left
- [ ] 5. Change one thing at a time; undo what didn't help
- [ ] 6. Check the basics: right code, right config, tools working
- [ ] 7. Stuck 30+ minutes? Ask someone else (say what you saw, not your theory)
- [ ] 8. Write a failing test that shows the bug
- [ ] 9. Fix the cause, not the symptom
- [ ] 10. Prove it: same steps pass; take the fix out, it fails; put it back, it passes
- [ ] 11. Fix the process: how did it get in, what stops the next one
- [ ] 12. Full check command; report
```

More detail for each step is in `references/debugging-rules.md`.

### 1. Understand the system

Read the code, docs and comments for the part involved **before** changing anything. Know what it's supposed to do and what crosses each boundary (screen → API → database → outside service). The part you don't understand is usually where the bug is. Look details up (argument order, config keys, what a library function returns for empty input) instead of guessing. Docs and comments can be wrong; check them against what the code does.

### 2. Make it fail

Reproduce it, from a known start (fresh reload, fresh test account, known data). Write the steps down and follow them yourself. Three reasons: so you can look at it, so you can find the cause, and so you can tell when it's fixed.
- **Use the real failure, not a copy of it.** Make the real failure happen more often (repeat the steps in a loop, add load, run the test 50 times). Don't rebuild "something similar" on a different setup; it isn't the same bug.
- **Intermittent?** Something you don't control is changing: timing, async order, uninitialized data, random input, an outside service, other users. Find it, control it, then vary it on purpose. If you can't yet, log lots of detail on every run and compare failing runs with passing ones, looking for what's always there when it fails (the "signature").
- **Never on production data.** Reproduce locally or on staging with test data.
- "That can't happen" isn't an answer. It happened; make it fail in front of the doubter.

### 3. Look before you guess

Guessing then patching usually fixes the wrong thing, can hide the bug by changing timing, and can break something else. **Look at the failure until the detail leaves only a few possible causes.**
- Read the full error and stack trace. Show the user the real error and what it means.
- Look at real values: logs, the Network tab (request, response, status), database rows, variables at the failing line.
- Add temporary logging (timestamp, place, expected vs actual). Then make it fail again **with** the logging in, because adding logs or a debugger can change timing and hide the bug.
- Guess only to decide where to look next; confirm by seeing. Exception: a likely cause with a cheap, harmless fix may just be tried.

- **Lots of failures to look at?** Put failing and working cases side by side and compare them field by field: browser, account age, plan, country, app version, size of the data, time of day. The field that differs points at the cause.

### 4. Narrow it down by halves

The only rule that actually finds the bug. Pick a range where good turns bad (the request is right going in, the screen is wrong coming out) and check the halfway point:
- Data right at the middle? The bug is further along. Wrong? It's earlier.
- Start from the bad end and work back toward the cause; at a fork, test which branch is bad.
- Put an easy-to-spot value through the system (`TEST-1234`) so where it gets changed is obvious.
- If you end up at the edge of your range, your range was wrong; widen it.
- **Fix other known bugs and noise first** (race conditions, warnings, uninitialized values). Bugs hide each other.

### 5. Change one thing at a time

- One change, then test.
- **If a change didn't fix it, undo it right away.** Leftover "tries" cause new bugs.
- Before changing anything, take in all the evidence.
- **Compare with a working one:** a log from a passing run next to a failing run, same machine, same build, back to back.
- **What changed since it last worked?** Find the last good version and the first bad one (`git bisect` does this by halves; steps in `save-my-work`, "Finding things in history"), then read the diff. `git log -S "text"` finds when a line appeared. Sometimes the new change only exposed an old hole; plug the hole, not just the path to it.

### 6. Check the basics

Question the "obvious" assumptions; these bugs are the easiest to fix and the easiest to miss:
- Is the code you're testing the code you changed? (Server restarted? Build rebuilt? Browser cache? Right branch deployed? Right environment variables?)
- Did setup actually happen? (Migrations run, database seeded, feature flag on, service running.)
- Does your tool work? A log line that only prints when the event happens will never show if logging is broken: print in both cases. Run a test you know should fail to prove the test can fail.
- Does the test setup match the real thing? A fake or test service that's more forgiving than production (a mock payment provider, a local email catcher, a test database with looser rules) can hide a bug that "works in testing". Check what the fake does differently.
- Did the earlier "fix" actually work? Someone's previous attempt may be in place and doing nothing. Check it against the evidence, and leave it in while you test, since that's what's failing now.

### 7. Ask someone else

Stuck for 30+ minutes, or going in circles? Explain it to someone (or write it out as if you were). Ask whoever knows the library or service best, including its maker's support: they may know the answer in a minute.

**No finger-pointing.** "It must be the frontend" / "it must be the backend" stops anyone looking. Whoever is looking follows the evidence across the line; the bug is everyone's until it's found. Check the library's docs, issue tracker and changelog again with your new focus. When you ask, **report symptoms, not theories:** what you did, what you saw, what's intermittent, anything odd even if it seems unrelated. Your theory drags the helper into your rut.

### 8. Write a failing test

Before fixing, write the smallest test that reproduces the bug and fails for the right reason (see `test-first`). Put it at the lowest layer that can catch it. If it can't be automated (a visual glitch, a one-off data problem), write the manual steps in the bug log.

### 9. Fix the cause, not the symptom

Replacing a blown fuse just blows the next one. Ask "why?" until you reach the cause: the null came from an API that returns null for new users, not from the screen that crashed. Fix it there. If a quick patch is needed now, say it's a patch and open a ticket for the real fix.

### 10. Prove it

- **Re-run the exact steps that made it fail.** It must now pass under the same conditions.
- **Take the fix out:** the test fails. **Put it back:** the test passes. This proves it was *your* fix, not a coincidence.
- For intermittent bugs, "it didn't fail in 20 tries" isn't proof. Prove it by the signature: the condition that caused it now happens and nothing breaks.
- It never just goes away by itself. If it stopped failing and you didn't fix it, something changed conditions; it'll be back. If it can't be reproduced at all, add logging that captures the details next time it happens in production (a "trap") and say so.

### 11. Fix the process

Ask how this kind of bug got in and what stops the next one: a test case type added to future test lists, a lint rule, a type, a checklist item in `review-my-code`, a better error message. Note it in the bug log.

**Fix the whole class.** If the cause is a pattern (one missing check, one wrong setting), look for the same pattern elsewhere and fix it there too; it will fail there later.

**There may be several causes, not one.** A bug often needs two or three things to line up. The cause that turns up under two different questions is the best suspect. Then ask: why did the way we work let this through?

### 12. Check and report

Run the full check command and report its real result. Remove temporary logging (keep any debugging tool worth keeping, in version control). Report: the cause in one sentence, the fix (files and what changed), the test that now guards it, the process fix, and anything still unexplained.

## When the bug comes from a user report

You can't see their screen, they may not describe it accurately, and they may have changed things before telling you. So:
- Get the system's own evidence: logs with timestamps, the error ID shown on screen, browser console output, app version and device. Label which is the failing case and which is a working one.
- Ask them to tell you what they did, in their own words, step by step ("and then what happened?"), rather than "did you do X?". People say yes to questions they didn't understand.
- Assume nothing about their setup (browser extensions, old app version, a VPN, a proxy at work). Check it.
- Search past bug reports and support notes first; it may be known.
- Once fixed for them, log it so the next person finds it, ask them to report anything odd, and if you only found a workaround, file the real bug.

## Output

The fix, a regression test, and a bug log (`references/bug-log-template.md`) attached to the ticket or the pull request description.

## Common mistakes

- **"It only happens sometimes, ignore it."** Once in a thousand is every day once you have users.

- **Guessing and patching** until the symptom stops. The cause is still there.
- **Changing several things at once.** You don't know which one worked, or which one broke something else.
- **Leaving failed "tries" in the code.**
- **"Fixed" without re-running the original steps** or without the take-it-out check.
- **Debugging the wrong build** (cached, not restarted, wrong branch).
- **Weakening a test so it passes.** Never, without asking.
- **Debugging on production data.**
- **Asking for help with your theory instead of the symptoms.**

## Stays human

- What the correct behavior is when the spec is unclear.
- Whether a quick patch is acceptable for now.
- Whether a bug is worth fixing at all, or is accepted.

## Next step

- Fix ready → `review-my-code`, then `wrap-up`.
- Touches login, permissions, money or personal data → `security-check`.
- The bug was a test that fails at random, not the app → find what it shares with other tests (time, order, leftover data) and fix that. Don't just run it again.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
