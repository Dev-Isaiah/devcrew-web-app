---
name: fix-a-bug
description: 'Find the real cause of a bug and fix it for good. Say "fix this bug", "it doesn''t work", "why is this happening". Use when something is wrong but not a production emergency. Start this skill first, before you read or change code, whenever something the user built does not work, does nothing, or gives an error.'
---

# Fix a bug

Don't guess. Make it fail on purpose, look, narrow it to one place, fix that, prove it. Production down, data exposed or users being hurt right now: run `its-broken` first. Project rules win. First read `../ask-the-crew/references/plain-talk.md` and the project state; update the bug's ticket if there is one.

Need steps, expected, actual and evidence before starting. Copy the steps as a checklist, tick them off, and keep a bug log (below).

1. **Understand.** Read the code, docs and comments for the part involved, and what crosses each boundary (screen, API, database, outside service). Look up argument order, defaults and empty-input behaviour. Docs can be wrong; check them against the code.
2. **Make it fail** from a known start (fresh reload, account, data), with written steps. Use the real failure, not a lookalike. Intermittent: something uncontrolled is changing (timing, async order, unset values, random input, outside service, other users). Raise the rate (loop, load, 50 runs), hold it still, then vary it on purpose; or log heavily and compare failing runs with passing ones for the signature. Never on production data. "That can't happen" isn't an answer.
3. **Look before guessing.** Full error and stack trace (show the user), Network tab, database rows, values at the failing line. Add logs with time, place, expected and actual, then make it fail again with them in, since logging can change timing. A guess only decides where to look, but a likely cause with a cheap, harmless fix may just be tried. Many failures: compare failing and working cases field by field (browser, account age, plan, version, data size, time).
4. **Halve it.** Take a range where good turns bad and check the middle: right there means later, wrong means earlier. Work back from the bad end. Send an easy-to-spot value (`TEST-1234`) through. At the edge of your range, widen it. Fix other known bugs and warnings first; bugs hide each other.
5. **One change at a time.** Undo at once what didn't help. Compare with a working run, same build. What changed since it last worked? `git bisect`, `git log -S "text"`. A new change may only expose an old hole: fix the hole.
6. **Check the basics.** Is the code running the code you changed (restart, rebuild, cache, branch, env vars)? Did migrations, seed data and flags run? Does the logger or test itself work? Is a mock more forgiving than the real service? Is an earlier "fix" doing nothing? Check it against the evidence, but leave it in while you test: that's what's failing.
7. **Stuck 30 minutes?** Explain it to someone, or write it out. Check the library's docs, known issues and changelog. Report symptoms, not theories. No finger-pointing.
8. **Failing test first** (`test-first`): smallest one, lowest layer, failing for the right reason. Can't automate it? Manual steps in the log.
9. **Fix the cause, not the symptom.** Ask why until you reach it: the null came from the API, not the screen that crashed. A quick patch is called a patch and gets a ticket.
10. **Prove it.** The same steps pass. Take the fix out, it fails; put it back, it passes. Intermittent: show the triggering condition now happens and nothing breaks; "20 clean runs" isn't proof. Stopped by itself? It will be back: leave logging that catches it, and say so.
11. **Fix the process.** How did it get in, what stops the next one (test type, lint rule, type, review item)? Look for the same pattern elsewhere and fix it there. There may be several causes.
12. **Check and report.** Run the full check command, give its real result, remove temporary logs.

**From a user report:** get timestamped logs, error ID, version and device. Ask them to tell it step by step, not "did you do X?". Assume nothing about extensions, VPN or old versions. Search past reports. Log it once fixed; if you only found a workaround, file the real bug.

**Report:** cause in one sentence, files changed, the test that guards it, the process fix, anything unexplained.

**Bug log** (attach to the ticket or pull request description): ticket, environment and build · steps to fail, x of y · evidence with UTC times · trail table (change or check, result, kept or undone) · good at, bad at, middle checked · cause · fix · proof · process fix · still unexplained.

**Never:** weaken a test to pass without asking, leave failed tries in the code, ignore "it only happens sometimes".

**Theirs to decide:** correct behaviour when the spec is unclear, whether a patch will do, whether it's worth fixing.

**Next:** `review-my-code`, `wrap-up`. Touches login, permissions, money or personal data: `security-check`. A randomly failing test: find what it shares with others (time, order, leftover data); don't just re-run.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
