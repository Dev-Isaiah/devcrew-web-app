# The plan page

`docs/plan.html` pictures the plan for the owner. If people already read a tracker board, offer it once.

`new-project` creates it without tickets, `plan-the-build` adds them, `plan-screens` matches the path to real screens, `wrap-up` or `is-it-done` marks a ticket `done`, the next `now`, and changes `updated`.

1. No `docs/plan.html` yet: copy `plan-page-template.md` to it. Edit only the `PLAN` block.
2. Check: exactly one milestone `now`, at most one ticket `now`, numbers match the tracker.
3. Say: "Open `docs/plan.html` to see your plan as a picture."

- `oneLine`: two short sentences, who does what.
- `path`: 3 to 6 screens in order, titles start with the action, real app words. `picture`: `list`, `times`, `form`, `done`, `text`, `cards` or `pay`.
- `milestones`: what people can do ("Customers can book"). Later ones: ticket titles only.
- Tickets: `title` (verb first), `does` (one sentence), `tryIt` (one action, small first letter, follows "When Claude says it's ready,"), `lookFor` (exact words seen), `ifNot` (what to type, no full stop).
- `later`: a few saved ideas.

Say only what is being built, one screen row per line. No tool names, worrying dates, percentages, keys, passwords or real customer details: it's saved with the code.
