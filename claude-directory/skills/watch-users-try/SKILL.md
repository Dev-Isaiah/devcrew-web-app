---
name: watch-users-try
description: 'Watch three people use it and see where they stick. Say "can people actually use this", "usability test". Use automatically when a prototype, mockup or built screen needs checking with real people. Start this skill first when a request matches.'
---

# Watch users try

Project rules win (script, consent wording, participants, severity scale, where findings go). First read `../ask-the-crew/references/plain-talk.md` and any project state.

Problem not known yet: `talk-to-users`. Review without users: `check-usability`. Accessibility: `check-accessibility`.

Copy the steps as a checklist and tick them off.

1. Goals: 2 to 4 questions. Every task serves one.
2. What and who:
   - Test early and rough, same day each month or cycle. Before designing, test the current version or a competitor's, for lessons only.
   - Sketch: 5 minutes, "What is this for?", not "Do you like it?". Wireframe: are names and groupings clear? Mockup: do visuals make it harder? Working prototype or screen: full session. High fidelity only for interactions, visual hierarchy or response times.
   - 3 people per round, fix, test again. Two user groups: alternate rounds, or 2 to 3 from each.
   - Use their real device: phone (shared screen or camera) or computer with mouse and keyboard.
   - Recruit your users, then target audience, then almost anyone. Include someone using a small screen, keyboard only, zoom or assistive settings, or note the gap.
   - **Never AI stand-ins.**
3. Tasks: list the 5 to 10 most important things people must do. Pick those that must work, worry the team, or cause trouble in support or analytics. Add 1 or 2 spares. Give role, goal, reason and needed details (test login), never the steps. Check, fix, re-check:
   - no interface words; realistic, their own data if possible
   - clear end, success written in advance
   - one failure doesn't block the rest
   - no using search, unless testing it
   - one large-type card each, unnumbered
4. Script: fill `references/usability-test-script.md`. 30 to 60 minutes per session.
5. Pilot a day or two before, about 15 minutes, almost anyone. Fix tasks that are unclear, long or give away the answer.
6. **Sessions, run by a person, not Claude.**
7. Log after each session: one row per problem, with exact quotes. Log what worked too, so it isn't "fixed".
8. Rank after all sessions: how bad (stops, slows, annoys) times how many will hit it. A blocked key task comes first even if one person hit it, then small annoyances everyone hits.
9. Debrief the same day, about an hour, ideally only people who watched.
   - Each reads out their three worst; tick repeats. Only problems someone saw count. Rank the ten worst.
   - Commit fixes from the top **without skipping** until capacity is used, at least the top three. Quick, cheap fixes: separate list, never instead.
   - Make the smallest change that eases the *observed* problem. Tweak wording, size, position or order, tweak harder, then try another tweak, before any redesign: redesigns slip. Prefer removing to adding instructions.
10. Re-test next round, or try a doubtful fix on anyone now.

## Session rules

- Ask them to think aloud, then stay quiet and neutral. Never help, point, ask "Was that easy?", or share or agree with views. Prompt only when unsure what they're thinking. Save "why?" for probing.
- Move on when they finish, get upset, time is short or you've stopped learning (wait a little first): "That's really helpful; let's move on." If they wrongly think they're done, ask them to try another way.
- Note feature ideas; don't promise or backlog them.
- The team watches from another room or screen share.
- **Remote:** a helper runs the tech; observers stay muted, off camera, in a private chat. Before: get a signed recording consent form (also ask on the call; spoken alone may not be enough); send observers instructions and a "top three problems" sheet. An hour before: check tech, tasks, fresh data. Public site: paste the link. Private prototype: share your screen and give control. Paste each task in chat.
- **Care:** if they stop early they still get promised thanks or payment. First names only, no faces recorded. Keep recordings under your control; delete when not needed. Blur personal details in clips; don't circulate clips of colleagues.

**Output:** filled script saved where research lives, suggested tickets for problems that stop or slow people, three-minute team summary.

**Theirs to decide:** who to recruit, consent, recording, deletion, reading the participant, final ranking, fixes versus release date.

**Next:** `plan-screens` for flow, `make-it-look-good` for visuals, `plan-the-build` for tickets. Nobody needed it: `talk-to-users` or `test-my-idea`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
