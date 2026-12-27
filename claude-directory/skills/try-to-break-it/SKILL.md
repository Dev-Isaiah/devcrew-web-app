---
name: try-to-break-it
description: 'Poke at a feature to find hidden bugs. Say "try to break it", "find bugs", "QA this". Use after a feature is built, before a release, or when something "feels off". Start this skill first when a request matches.'
---

# Try to break it

Use the feature like a curious, impatient, slightly evil user to find what scripted tests miss. Project rules win (test environment, tracker, report format). First read `../ask-the-crew/references/plain-talk.md` and the project state.

**Rules**
- Never on production: it breaks things for real people. Use local, preview or staging, test accounts, fake data. Attack-style input on systems you don't own can be illegal.
- Catch, don't fix. Report the bug and keep exploring; `fix-a-bug` fixes it.
- Report only what you saw this run, bug or pass, with steps, result and a screenshot, trace or log line. No evidence, no finding.
- No random clicks or fixed checklist: design each test from what you just saw.
- Tested = scripted checks + exploring. Explore each piece as it's built, even before a screen exists.

Copy the steps as a checklist and tick them off.

0. **App nobody understands?** First session maps, not hunts: what it does, a simple input and its result, settings, ways around the screens, how to trigger errors. Save a map, things to vary, charters and core checks to repeat after every change. Ask support or the owner what worries them.
1. **Charter and timebox (30 to 90 minutes).** "Explore (target) with (resources) to discover (information)", not too broad or narrow. Sources: vague spec parts, Never/Always rules and nightmare headlines in `docs/test-plan.md`, TODO and "hack" comments, bug list, support messages. Check charters with the owner. Off-mission ideas become new charters; pick the next after learning from this one. Feature still planned: ask "what if?" and agree what it must handle.
2. **Set up.** An account per role (owner, member, signed out), Console and Network tabs, streaming server logs, recording, notes.
3. **Happy path once**, as the baseline.
4. **Vary things** (below). Pick what fits and combine. Watch the whole screen and logs for flicker, delays, numbers changing elsewhere.
5. **Map states and interrupt each.** Draw what you see, not what you know of the code. A new state is where possible actions or results change, such as any "while..." or spinner. Events come from the user, outside (webhook), system (job) or time.
   - Try every route between states (single edit, bulk, import, API); one may skip a rule.
   - In each: cancel, log out, expire the session, close the tab, go offline, refresh, kill the server. Is anything lost or duplicated?
   - Make a states x events table; try the empty cells.
   - Can't reproduce? Gather logs, inputs and times. List every variable (time, device, account, load; often several matter), look for patterns, map states around the timing, ask people who know other parts. Making it happen more often is usually enough to fix it.
6. **Judge** by Never/Always rules, consistent totals, standards (WCAG, OWASP, other sites), sensible ranges, true sort order, undo returning to the start. Ask "can the user use the result?", not "did it finish?" For login, try pages they should and should not reach.
7. **Write bug reports** (below), one per bug, in the tracker if connected, else the notes.
8. **Debrief** in facts, not verdicts. Stop when no questions are open, nothing new is learned, more wouldn't change a decision, or another area matters more. Out of time: open questions become a charter. Each bug gets the check that would have caught it (test or Never/Always rule); odd inputs that found bugs join the seed data. The feature isn't done until flows found here are automated. Many surprises: say the process upstream is broken (vague tickets, no tests first).

## What to vary

- **Count:** 0, 1, many; each limit and just past it; first, middle, last; sort 9 vs 10; deep nesting.
- **Input:** one value per group treated alike; empty, spaces, 5,000 characters, emoji, right-to-left, O'Malley, 31 February, negative, letters in numbers, every valid format; type, paste, autofill, keyboard only.
- **Files:** missing, empty, corrupt, locked, huge, a program renamed as a picture, same name twice, from a phone; storage full.
- **Edges:** sketch the app, users and dependencies; ask "what if?" at each link. Even your own database can hold unchecked data.
- **Follow the data:** enter `<b>` and `' OR 1=1 --`, then check everywhere it lands: view, search, export, email, logs, admin, payment provider.
- **Records:** create, read, update, delete by every route, including undo. Fill optional fields, save, clear, save: old value gone? Child with no parent, delete a parent with children, move a child, remove the last link; check search, reports, logs, emails, recent lists.
- **Repeat and order:** double click, click before load, refresh after submit, Back after paying, Forward, two tabs, skip or swap steps, pay for one and ask for two, open a mid-flow bookmark signed out.
- **Access:** no, some, all permissions ("none" treated as "all"?); change the ID in the URL; edit or clear cookies and storage; personal or card data in logs or URLs.
- **Two users:** edit the same record, buy the last item.
- **Time:** overnight, session expiry with unsaved work, time zones, midnight, month end, leap day, clock change.
- **Starve:** slow 3G, offline, low memory, block one request, each dependency slow or down.
- **Phone:** lock, call, low battery, WiFi to mobile data, switch apps; main browsers and phone width.
- **Habits:** every way to close, save, cancel; play the impatient boss, power user, worst nightmare; pair the app's things and actions at random, string several together; nonsense pairs ("export an invite") are best.
- **No screen:** vary record count, `null`, `&`, broken input, request rate; check status codes (200 with an error body, 500 for bad input).
- **Errors:** useless messages, stale caches, leftover UI, endless spinners.

## Templates

**Bug report:** title naming the symptom; environment, build, browser and size, account and role; severity (blocker, major, minor, cosmetic: how bad x how many users); how often (x of y); charter; steps from a known start; expected, and which rule says so; actual, with exact error text and amounts; evidence with UTC times; anything else odd. Symptoms, never theories: they mislead the fixer.

**Session notes:** charter; date, planned and actual minutes; environment, build, accounts; evidence folder; timed notes; bugs (title, severity, link); what works; still unknown; owner questions; covered, not covered; new charters; tests to automate (flow, layer, skill).

**Output:** notes, bug reports, short summary: charter, time spent, bugs by severity, not covered, tests to add.

**Theirs to decide:** which charters matter most, bug or intended, severity that affects a release date.

**Next:** bugs: `fix-a-bug`. Small logic: `test-first`; whole journeys: a browser tool such as Playwright; then `run-tests-automatically`. Before release: `ship-it`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
