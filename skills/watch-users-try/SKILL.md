---
name: watch-users-try
description: 'Watch three people use it and see where they stick. Say "can people actually use this", "usability test". Use automatically when a prototype, mockup or built screen needs checking with real people.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: ux-researcher
  level: intermediate
---

# Watch users try

> **In plain English:** Watch a few real people try to do real tasks with your design, then fix the worst problems first. It is a test drive with the owner in the driver's seat: you sit in the passenger seat, keep your hands off the wheel, and note every place they hesitate.
>
> **Use it when:** a sketch, clickable mockup or built screen exists and you want to know if people can use it.
> **You get:** a test script, then an issue log and a ranked list of committed fixes.
> **Usually takes:** 1 to 2 hours to prepare; a morning for 3 people; a debrief over lunch the same day.
> **Phase:** Design, Ship

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define a test script, consent wording, participant rules, a severity scale or where findings go, use those instead of the defaults here.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- A prototype (clickable mockup, paper sketch or built screen) exists and you want to know if people can use it.
- Before a beta or launch, after a redesign, or when support keeps hearing the same confusion.
- Small and often beats big and rare: one short round per meaningful change.

Skip it when you don't yet know the problem you're solving: use `talk-to-users` first. To review screens without users, use `check-usability`. For accessibility, `check-accessibility`.

## Workflow

Copy this checklist into the response and tick it off:

```
Usability test progress:
- [ ] 1 Two to four learning goals written
- [ ] 2 What to test (prototype, fidelity, device) and who (3 people) decided
- [ ] 3 Task scenarios written; checked for leading words; fix, re-check
- [ ] 4 Script built from references/usability-test-script.md
- [ ] 5 Pilot session run; script edited
- [ ] 6 Sessions run by a person (observe, don't help)
- [ ] 7 Issues logged after each session
- [ ] 8 Each problem ranked: how bad times how many
- [ ] 9 Debrief same day: ranked list, fixes committed worst first, smallest fix that works
- [ ] 10 Fixes re-tested in the next round
```

### 1. Learning goals

Write 2 to 4 questions the test must answer. Examples: "Can a new user create a quote without help?" "Do people understand what the total includes?" Every task must serve at least one goal.

### 2. What and who

- **When:** as early as possible. The rougher it is, the less you want to show it, and the more you gain by showing it. Problems found in a sketch are cheap to fix; some found at launch can't be fixed at all.
- **Make it a habit:** the same day every month or cycle, three people, and the fixes chosen the same day. A date in the calendar survives busy weeks; "when we have time" doesn't.
- **Before designing anything:** test the current version or a competitor's product on the same tasks to learn what works. Skip the fix list for those; just discuss lessons.
- **Prototype:** low fidelity (sketches, grey boxes) is fast, and people criticize it freely. Use higher fidelity when you're testing specific interactions, visual hierarchy or real response times. What each stage can answer:
  - A single sketch: a five-minute check. Ask "what do you make of this, what is it for?", not "do you like it?".
  - Wireframes (rough box layouts): do the names and groupings make sense, and is it clear where things live ("where would you find...?").
  - Visual mockups: has the visual design made anything harder to understand?
  - Working prototype or built screen: the full session below.
- **How many:** 3 people per round, then fix and test again. The first few people find more problems than you can fix in a month; more rounds beat more people. A good rhythm is one morning a month.
  - Two clearly different user groups: alternate them across rounds, or test 2 or 3 from each.
- **Device:** test on what people will really use. If they use the site on a phone, test on a real phone (share the screen or point a camera at it). If they use it at a desk, test on a computer with a mouse and keyboard.
- **Who:** your own users if you have them, then people in your target audience, then almost anyone. Recruit loosely: most problems trip up everyone.
- **Never AI stand-ins.** Asking an AI to pretend to be users ("synthetic users") is not research. Only real people count. Include at least one person who uses a small screen, keyboard only, zoom or other assistive settings, or note the gap.

### 3. Task scenarios

First list the 5 to 10 most important things people must be able to do. Then choose this round's tasks from it with three filters:
1. Tasks that must work or the product fails.
2. Tasks the team is worried about.
3. Tasks that support tickets or analytics flag as trouble.

The tasks must match what users really come to do, not what the team wishes they did. Keep one or two spare tasks for people who finish early.

Turn each task into a scenario: a short role and reason ("You are..., you need to...") plus any details they need but wouldn't know, such as test account details. Cut every detail that doesn't help. A task gives a goal and a reason, never the steps.

| Weak task | Better task |
|---|---|
| "Click New Quote and add a product." | "A customer wants a price for two standing desks. Start a quote for them." |
| "Use the filter to find red items." | "You only want items that ship this week. Find one." |
| "Is the checkout easy?" | "Buy the cheapest option and have it sent to your office." |

Check every task, fix, re-check:
- [ ] No label, button name or menu word from the interface appears in the task.
- [ ] It sounds like something this person would really do, with realistic details (use their own data where possible).
- [ ] It has a clear end, and "success looks like" is written down in advance.
- [ ] Tasks run in a sensible order and one failure doesn't block the rest.
- [ ] Unless search is what you're testing, the script asks people not to use it (otherwise you only test the search results).
- [ ] Task cards are printed one per card in large type, without numbers, so you can reorder or skip them.

### 4. Script

Fill `references/usability-test-script.md`: intro, background questions, first-impression tour, tasks, neutral prompts, probing, observation sheet, wrap-up and issue log.
- Aim for 30 to 60 minutes per session. The script's timeline assumes 50 minutes with a 10-minute reset gap.
- The facilitator reads the intro word for word. Ad-libbing tends to slip in words like "opinion" or "feedback" that change what people think you want.

### 5. Pilot

A day or two before, run the scenarios past almost anyone (a colleague or friend is fine) for about 15 minutes: read each one and let them start. Fix tasks that were unclear, ran long or gave away the answer. Rehearse reading the intro aloud a few times so it sounds natural.

### 6. During sessions (a person runs this, not Claude)

Running it remotely (a video call such as Zoom):
- **Roles:** the participant; the facilitator; a helper who runs the call, admits observers and handles tech hiccups so the facilitator can focus; observers who watch with camera and mic off and talk only in a private chat.
- **Before the round:** email the recording consent form and get it signed back before test day (ask for spoken consent on the call too: in some places spoken alone isn't enough). Send observers the instructions and a "top three problems" sheet.
- **On test day:** an hour before the first session, run a quick setup check: the task document is ready, the call's audio, video and screen sharing work, and a fresh copy of the sample data is loaded.
- **Showing the product:** paste a link in the chat for a public site. For a private prototype, share your own screen and let them control it, so they don't have to install anything or make an account.
- **Tasks:** paste each task into the chat and also read it aloud, so you know they heard every word.
- **Optional team Q&A (about 15 minutes):** after the session, observers ask the participant their own questions directly. People usually enjoy it, and the team gets answers to its questions.

Reminders for the facilitator:
- Say it plainly: "We're testing the design, not you. Anything confusing is our fault and useful to us."
- Ask them to think aloud, then stay quiet. Silence is the job.
- Prompt whenever you're not sure what they're thinking, not on a timer. If they're clearly reading or on a sensible path, let them be.
- Use only neutral prompts: "What are you thinking?", "What are you looking at?", "What did you expect to happen?", "What would you do if I weren't here?" Small acknowledgments ("mm hm", "OK") and paraphrasing back what they said are fine.
- Answer their questions with a question ("What do you think?"). Keep a steady, mildly pleased face. Don't share your own views of the design, and don't agree with theirs.
- Never point ("the button on the right"). Never ask "Was that easy?"
- Save "why did you do that?" for a short probing section after the tasks, so you don't break their flow or leak clues. Jot a note and come back to it.
- Move on when they've finished, when they're getting upset, when time is short, or when you've stopped learning (give it a little longer first; useful things often happen then). Use "we" language: "That's really helpful; let's move on." If they think they're done but aren't, ask them to try another way.
- Their feature suggestions go in the notes, not the backlog (the to-do list of future work). Let them talk it through; often they conclude they'd keep doing it the old way.
- Ask for comparisons to how they do it today with a specific example, not a rating. A commitment ("I'd try it on a real job next week") is data; a compliment is not. Skip satisfaction scores: with a handful of people they mean little, and people rate kindly even after struggling.
- Repeat their own words back as a question ("It's 'hiding'?") instead of explaining.
- Invite the team to watch live from another room or a screen share. Each observer writes down the three worst problems they saw after every session.
- Between sessions: reset the data and browser history so earlier visits don't leave clues, and write quick notes. If one task clearly failed for an obvious reason, you may change or skip the task, or make a tiny fix (under 5 minutes, like a wording or style change) before the next person; this fix-as-you-go style is called RITE testing. Log that you did.

Duty of care (people leave in no worse shape than they arrived):
- They can stop at any time and still get any promised thanks or payment.
- Use first names only. Don't record faces.
- Keep recordings under your control, and delete them when no longer needed.
- Blur personal details in any clips you share. Don't circulate clips of colleagues who took part.

### 7. Log issues after each session

One row per problem in the issue log: what happened (the problem, not the fix), which participants hit it, and the task. Keep exact quotes. Also log what worked well, so it isn't "fixed" by accident.
Give each task one of three marks per person: **easy**, **struggled**, **gave up**. It's enough to see what to fix, and to see it get better next round.

### 8. Rank (after all sessions)

No elaborate scale needed. Use common sense: **how bad is it for the person, times how many people will hit it.** A problem that stops people finishing a key task comes first even if one person hit it; a small annoyance everyone hits comes next. Mark each "stops them", "slows them" or "annoys them" and note how many of the 3 hit it.

### 9. Debrief and commit to fixes

Hold it the same day, about an hour, while memories are fresh. If you can, only people who watched at least one session take part. It keeps the talk on what was seen, not opinions.

1. Each person reads out their three worst problems. Write them all where everyone can see; when someone saw the same thing, add a "me too" tick instead of a new line. Only problems someone actually saw count.
2. Pick the ten worst, then rank them: how badly it hurts times how many people it will hit. The hardest calls are rare-but-severe problems and common-but-minor ones.
3. Work down the ranked list **without skipping any**, agreeing the smallest fix for each, until this cycle's fixing capacity is used up. The top three are the minimum. Fix the worst first: easy, minor problems are tempting, and the serious ones survive month after month.
4. A fix can mean making the problem happen less often or hurt less when it does. Choosing the fix: what's the smallest, simplest change that would stop people having the problem you *observed*?
   - Don't turn "he struggled with that menu" into "redesign navigation".
   - Tweak first (wording, size, position, order). If it doesn't work, try a stronger version, then a different tweak, before any redesign.
   - Taking something away often beats adding instructions.
   - Watch for side effects.
5. Push back on "it'll be fixed in the redesign". Redesigns slip, and users suffer meanwhile. Ask for the smallest change that helps now.
6. Keep a separate list of quick, cheap fixes to do anyway.
7. Each finding gets evidence, severity, one action and a suggested owner.

Afterwards, send a summary people can read in three minutes: what was tested, the tasks, the fixes committed, a short clip or two, and the next test date.

### 10. Re-test

Often you can tell by looking whether a tweak solves the observed problem. If unsure, run a quick check with anyone on just the affected task, or include it in the next round. The next round also finds the problems the old ones were hiding.

## Output

- The filled `references/usability-test-script.md` (issue log and ranked fix list at the bottom), saved where the project keeps research (ask if unclear).
- Suggested tickets for the problems that stop or slow people.
- The short summary for the team.

## Common mistakes

- **Helping.** One hint changes what you observe. Note it instead.
- **Tasks that name the button.** You end up testing whether people can read, not whether the design makes sense.
- **Testing 15 people once.** Three, fix, three again finds more.
- **Asking opinions.** "Do you like it?" tells you nothing about whether they can use it.
- **Writing the fix into the finding.** Record what went wrong first; debate solutions in the debrief.
- **Fixing the easy things and skipping the serious ones.**
- **Waiting until it's finished to test.** By then the worst problems are built in.
- **Improvising the intro.** A stray word like "feedback" turns the session into an opinion poll.
- **Pushing a struggling person to the bitter end.** You learn less from someone miserable. Note it and move on.

## Stays human

Claude drafts scripts, checks tasks and sorts the issue log; people decide:
- Running the sessions and reading the participant.
- Who to recruit, consent, recording and data deletion.
- Final ranking and which fixes to make now.
- Trade-offs between a fix and the release date.

## Next step

- Fixes committed → `plan-screens` to update the flow, then `make-it-look-good` for visual fixes, and `plan-the-build` to turn them into tickets.
- People didn't seem to need the product at all → back to `talk-to-users` or `test-my-idea`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
