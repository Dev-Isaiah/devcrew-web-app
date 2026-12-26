---
name: try-to-break-it
description: 'Poke at a feature to find hidden bugs. Say "try to break it", "find bugs", "QA this". Use after a feature is built, before a release, or when something "feels off".'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: qa-engineer
  level: intermediate
---

# Try to break it

> **In plain English:** Use the feature like a curious, impatient, slightly evil user, on purpose, to find what scripted tests miss. It's a crash test: you don't learn how safe the car is by driving it carefully around the block.
>
> **Use it when:** a feature is built and its tests pass, before a release, or when something feels off.
> **You get:** session notes, bug reports ready for `fix-a-bug`, and a list of new tests worth automating.
> **Usually takes:** 30 to 90 minutes per session (one mission each).
> **Phase:** Build (after a feature), Ship (before release)

**Project rules win.** If the project's `CLAUDE.md` or docs name a test environment, bug tracker or report format, use those. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`. Bugs go to the tracker if one is connected.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Ground rules

- **Never on production.** Explore a local build, a preview or staging, with test accounts and fake data. **Why:** trying to break things on the live app breaks them for real people, and "security-style" inputs against systems you don't own can be illegal.
- **Catch, don't fix.** Quality finds and reports bugs. Fixing goes to `fix-a-bug`. Mixing the two hides bugs: you stop exploring the moment you find the first one.
- **Exploring is not clicking at random** and not running a checklist. It is learning the feature and designing the next test from what you just saw.
- **Tested = checked + explored**. Scripted tests check what you expected; exploring finds what you didn't. You need both before calling a feature tested. Explore early and often, even before there's a screen: put data straight into the database or call the endpoint to see what happens.
- **Only report what you saw.** If Claude drives the browser (for example with a Playwright or browser tool), every bug needs evidence from that run: steps, the actual result, a screenshot or log line. Never report a bug or a pass that wasn't actually observed. AI explorers can invent findings.

## Workflow

Copy this checklist into the response and tick it off:

```
Exploring progress:
- [ ] 1. Write the mission (charter) and timebox
- [ ] 2. Set up: environment, test accounts, logs open, recording on
- [ ] 3. Learn the happy path once
- [ ] 4. Vary things (heuristics), watching the whole screen and the logs
- [ ] 5. Map states and interrupt each one
- [ ] 6. Judge results with Never/Always rules and other oracles
- [ ] 7. Write bug reports with evidence
- [ ] 8. Debrief: what was covered, what wasn't, new charters, tests to automate
```

### 0. New to this app? Start with a recon session

On an app nobody fully understands (inherited, old, no docs), spend the first session mapping, not hunting: what does it do, what goes in and comes out, a simple input and its result, how settings change things, ways around the normal screens (hidden config, direct data), how to trigger errors. End with a rough map, a list of things to vary and a list of charters. Then ask the people who rely on it (support, the owner) what worries them, opening with what you've learned so far, not a vague "tell me about it". Save what you learn: a photo of the sketch, a table of rule examples, a short list of core checks to repeat after every change.

### 1. Write the mission (charter)

One line:

> **Explore** (target) **with** (resources) **to discover** (information).

Examples:
- Explore checkout with the Back button, double clicks and a slow network to discover duplicate orders.
- Explore profile editing with very long, empty and special-character input to discover saving and display bugs.
- Explore team invites with two accounts in two browsers to discover who can see what.

A good charter gives direction but isn't a step list. Not too broad ("explore the app"), not too narrow ("check the button is blue"). Ideas for charters:
- Anything vague, assumed or dependent in the ticket or spec.
- The Never/Always rules and nightmare headlines in `docs/test-plan.md`.
- "What happens if...?" questions from anyone.
- TODO and "hack" comments in the code, the bug list, support messages.
- **Before building, too**: when a feature is being planned, ask the same "what if?" questions about the plan (signed in twice? config missing? more records than the limit?). Agree what it must handle then, so a bug found later isn't really a new requirement in disguise. Check charters with the owner: "If I found problems between this and saved searches, would you want to know?"

**Timebox it** (30 to 90 minutes). Ideas that pull you off mission become new charters in the notes; don't chase them now. Pick the next charter after you learn from this one.

### 2. Set up

- A test environment and test accounts for each role (owner, member, signed out).
- **Keep the evidence visible:** browser DevTools Console and Network tabs open, server logs streaming (`tail -f` or the host's log view). Logs show hidden work and errors the screen hides.
- Record: screenshots, a screen recording or a Playwright trace, so any bug can be shown again.
- Start a notes file from `references/session-notes-template.md`.

### 3. Learn the happy path once

Do the main job the normal way. Note what each step should do. This is the baseline everything else gets compared to.

### 4. Vary things

A variable is anything you can change, directly or indirectly: form fields, URL parameters, cookies, settings, the browser, the time, the order of steps, how fast you click. Work through the heuristics in `references/heuristics.md`. The ones that find the most bugs in web apps:

| Heuristic | Try |
|---|---|
| Zero, one, many, too many | Empty list, one item ("1 items"?), hundreds of items, more than any limit |
| Boundaries | Both sides of every edge: 0, 1, max, max + 1; on the exact limit and the nearest value past it |
| Goldilocks | Too short, too long, just right: empty, a 5,000-character name, emoji, leading spaces |
| Violate the format | 31 February, negative age, letters in a number field, a `.exe` renamed `.jpg`, an empty or broken file |
| Follow the data | Put odd characters (`<b>`, `' OR 1=1 --`, emoji, right-to-left text) in, then view, search, export and import it everywhere it goes. Bulk import often skips the form's checks |
| Do it twice | Double click Submit, refresh after submit, add the same item twice, open two tabs |
| Back, Forward, Bookmark | Back after paying, Forward again, bookmark step 3 of a flow and open it later or signed out |
| Some / none / all | No permissions, some, all. **Watch for "none" treated as "all"** (a user with no role acting as admin) |
| Two users at once | Two browsers, two accounts: both edit the same record, both buy the last item |
| Starve it | Slow 3G and offline in DevTools, block one API request URL to fake a service being down |
| Time | Leave it open overnight, let the session expire with unsaved work, change time zones, cross midnight |
| Real life interrupts | Lock the phone halfway, take a call, low battery, move from WiFi to mobile data, switch apps and come back |
| Skip a step | Jump straight to the last page's address, pay for one and ask for two, send step 3 before step 2 |
| Input method | Type vs paste vs autofill, mouse vs keyboard only, phone size |

**Break your habits**. You always type the same test address and click the same way; bugs hide where you don't go.
- **Nouns and verbs:** list the things (project, invite, file, comment) and the actions (create, share, move, delete, export). Pick pairs at random and string several together. Pairs that make no sense ("export an invite") are the best ones: working out what they could mean leads somewhere new.
- **All the ways to do one thing:** every way to close, go back, enter data (type, paste, autofill, drag), save, cancel or undo. Paste can skip checks that typing triggers.
- **Play a persona:** the impatient boss who clicks again and again when it's slow; the power user who finds the shortcut or the API; the early adopter on the newest browser; an exaggerated "worst nightmare" user. Use realistic data that bites (a surname like O'Malley).

**Things and how they connect**. List the things the app stores, their details and how they connect ("a team **has** projects; a project **has** files"). Then:
- **Create, read, update, delete each one, every way:** a form, import, a side effect (an automatic order, a received message), undo. Things made a side way often follow different rules.
- **Fill every optional field, save, then clear them all and save again.** Clearing optional values is a classic bug: the old value stays.
- **Zero, one, many children:** a project with no owner; delete a team that still has projects (are they deleted, orphaned, or does every page that shows them crash?); move a child to a different parent; remove the last link on either side of a many-to-many.
- **Follow it everywhere it shows up:** search, reports, lists, activity logs, "recent" menus, emails. Delete it and check each place still copes.

**What if? around the edges**. Sketch the app, the people and systems that use it, and everything it depends on (database, storage, email, payments, login provider). Every place you can reach directly is a trust boundary, even your own database and files: data can arrive there without your app's checks. Walk the sketch asking "what if this...":
- connection drops, or the other side is slow or doesn't answer (block or throttle the request in DevTools)?
- file is missing, empty, huge, corrupt or locked; the disk or storage quota is full?
- data came in through the side door (admin panel, import, a direct database fix) and skipped validation?
Follow user input to every output: admin screen, emails, logs, exports, the payment provider. Check for injection everywhere it lands, not just the form.

**No screen? Same ideas**. For an endpoint, function or job: vary the count (zero, one, many records or filters), the content (empty, `null`, very long, special characters like `&`, other scripts and alphabets), valid vs broken input, and how many and how fast requests come. Explore the language too: JavaScript's `[7, 3, 11].sort()` gives `11, 3, 7` because it sorts as text.

**Error guessing**: blank inputs with no helpful message; unclear error codes; a server timeout the screen never handles (spinner forever); residue after navigating; caches not cleared after changes; resubmit on Back; file uploads from different systems.

**Watch the whole screen, not just the field you typed in** (inattentional blindness). Flicker, a page drawn twice, an odd delay, a number that changed elsewhere, a console error: each is a clue.

### 5. Map states and interrupt each one

Draw the states you can **see** (not what you know of the code) with the events that move between them. Find states by asking:
- Can I now do something I couldn't before?
- Can I no longer do something I could?
- Do my actions now give different results?
- Anywhere you'd say "while..." ("while uploading", "while the payment is pending") is a state. A spinner is a hidden in-between state.

Events include user actions, outside events (a webhook arrives), system events (a background job finishes) and time passing (timeouts, nightly jobs).

Then:
- **All the ways:** every way to get from one state to another (edit one by one, bulk edit, import, API). Each path can skip a rule the others enforce.
- **Interrupt each state:** cancel, log out, let the session expire, close the tab, go offline, refresh. Ask: did it respond sensibly, does it recover, was data lost or duplicated, did a Never/Always rule break?
- **Turn the picture into a table** (states down the side, events across the top). Empty cells are transitions nobody designed. Try them.

**Every surprise is a hole in the net**. When exploring finds a bug, add the check that would have caught it (a test, a Never/Always rule). If exploring keeps finding lots of surprises, the process upstream is broken (vague tickets, no tests first), not just the code.

Hard-to-repeat bugs usually live in a short window (an event at just the wrong moment). Map the states around them.

**"Can't reproduce" bugs**. Every bug is 100 percent repeatable once you control every variable that matters, and there's almost always more than one. Gather all the evidence (logs, screenshots, input, times), look for patterns (time of day, one device or account, how busy things were), list every variable that might contribute, sketch the states around the timing, and work on it with people who know different parts. Making it happen more often is usually enough to fix it.

### 6. Judge the results

How to tell a result is wrong (oracles):
- The **Never/Always rules** in `docs/test-plan.md`.
- **Consistency:** the same number matches everywhere; totals add up; the list count matches the list.
- **Standards:** WCAG for accessibility, OWASP for security basics, how every other site does password reset.
- **Approximations:** within a sensible range; sorted lists are actually sorted; undo returns to exactly the start.
- **Ask the deeper question:** not "did the wizard finish?" but "can the user actually use what it made?". For login, try pages you should **and** should not reach.

### 7. Write bug reports

Use `references/bug-report-template.md`. One bug per report. Each has: where (environment, build, browser, account), exact steps from a known start, expected vs actual (the real symptom, not "it's broken" and not your theory of the cause), how often, and evidence. Rank by how bad x how many users hit it. File in the tracker if connected, else a list in the session notes. Hand over to `fix-a-bug`.

### 8. Debrief

**When to stop**: stop when you have no open questions, you're not learning anything new, more information wouldn't change any decision, or another area matters more right now. "The timebox ran out" is the weakest reason; if questions are still open, write them down as a new charter.

At the end, write in the notes, as facts, not verdicts ("saving a 5,000-character name returned a 500 error", not "profile editing is bad"):
- What was explored and what wasn't.
- What was found: bugs **and** what works (so nobody re-explores it), plus what's still unknown.
- Bugs found (links), questions for the product owner.
- New charters for next time.
- **Keep the nasty data:** add the odd inputs that found bugs (script tags, `' OR 1=1 --`, emoji, very long text) to the seed or test data, so automated tests keep hitting them every run.
- **New flows worth automating**, with a layer for each. A feature isn't done until flows found while exploring are automated. Small logic cases → `test-first`; whole journeys → a browser test tool such as Playwright.

## Output

Session notes (`references/session-notes-template.md`), bug reports, and a short summary: charter, time spent, bugs by severity, what wasn't covered, tests to add.

## Common mistakes

- **Stopping to fix the first bug.** You lose the session. Report it, keep exploring.
- **Only trying valid input.** Most bugs live past the edges and in the "while..." states.
- **Exploring on production.** Never.
- **Vague reports** ("checkout is broken"). Nobody can reproduce them.
- **Reporting theories instead of symptoms.** "The cache is stale" sends the fixer down your guess. Say what you saw.
- **Trusting an AI explorer's summary without evidence.** No screenshot, log or trace: not a finding.
- **Never turning findings into tests.** The same bug comes back next month.
- **Stopping only because time ran out.** Write the open questions down as the next charter.
- **Exploring only at the end.** By then bugs are expensive. Explore each piece as it's built.

## Stays human

- Which charters matter most this release.
- Whether an odd behavior is a bug or intended.
- Severity calls that affect a release date.

## Next step

- Bugs found → `fix-a-bug`.
- Flows to automate → `test-first`, then `run-tests-automatically`.
- Before release → `ship-it`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
