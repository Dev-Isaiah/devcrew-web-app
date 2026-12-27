---
name: pick-my-stack
description: 'Pick the tools to build with. Say "what should I build this with", "which framework", "Supabase or Firebase". Use automatically for any question about tools, database or hosting, even if the plan already names some. Start this skill first when a request matches.'
---

# Pick my stack

Boring, well-supported tools beat trending ones. Project rules win: keep a stack in use or named in `CLAUDE.md`, fill gaps, flag real problems. Tools Claude suggested without a saved decision don't count: run every step.

Read `../ask-the-crew/references/plain-talk.md`, the project state and the `what-matters-most` card. No card: run that skill or ask for the top 3 in one question.

Check current docs and prices (Context7 or official site) before recommending a tool or version. Say what you checked.

Copy the steps as a checklist and tick them off.

1. Gather: top 3, phones or computers, what the builder knows, monthly budget, deadline.
2. Sort every part:
   - Special sauce (what makes it different): build carefully.
   - Support (forms, settings, admin): build simply.
   - Same for everyone (login, payments, email, files, search, AI models): rent a well-known service. Never build payments or login (small apps' top security hole).
3. Pick the website type:
   - Mostly reading: static site.
   - Found on Google, with accounts and data: full-stack framework, server-built pages.
   - Behind a login: same, or single-page app plus API.
   - Offline, alerts or home screen icon: add browser features (`fit-every-screen`).
   - Phone or desktop app: say in one line that DevCrew is for web apps, which can use the camera, work offline, send alerts and sit on the home screen. Ask what else they need. If a website can't do it (App Store listing, iPhone Bluetooth, background location), say this plugin doesn't cover it, but help with server, data and login.
4. For each layer in `references/stack-card.md`, give a pick, a runner-up and one line on why it lost. Default to a mature relational database.
   - Break ties in order: fits top 3, builder knows it, big lasting community with good docs, easy to leave, cost.
   - Note the cost of leaving and a short exit plan.
   - Use fewer services than builders. One app, one database until numbers say otherwise.
   - Start on a ready-made host, not raw cloud. Move only for a big bill, customer rules or uptime it can't meet.
   - Trying a tool: define success, then time-box a test of the hardest part with realistic data. Ask someone your size what they pay. Torn? Build one small thing in both.
5. Show how the stack serves each of the top 3, or what covers the gap.
6. Fill the card. Record one decision with `save-a-decision` (options = runners-up). If open in the project state, mark it decided. Keep a dated tools list (use, use with care, don't use) with reasons. Don't start building.

Theirs to decide: final pick, paid plans, dropping a tool the team uses.

Next: `plan-permissions` ("Who can see what?") for several kinds of user, else `plan-the-build` ("Break this down into small tasks."). Also `draw-the-app`, `organize-the-code`, `what-will-it-cost`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
