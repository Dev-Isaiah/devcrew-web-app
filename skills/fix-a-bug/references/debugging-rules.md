# Finding a bug, in depth

More detail for the steps in `SKILL.md`. Open the part you're stuck on.

## Learn the part that's broken
- Read its docs, code and comments first, including the parts you think you know. Keep in mind they can be wrong.
- Know what normal looks like, or you won't notice what isn't.
- Know what goes into and comes out of each part. If you can't see inside one (an outside service), at least work out whether the problem is before it or after it.
- Copied sample code often leaves out error handling.
- Know what your tools can't show. A debugger hides timing problems. A profiler hides logic problems.
- Look up names, argument order and defaults. Memory is often wrong.

## Get it to happen on demand
- Start from the same clean state each time, write down the steps, then follow your own list.
- Raise how often it happens (repeat it, automate it, add traffic) on the setup where it really fails. A lookalike setup may have a different bug.
- Only some of the time? Something is changing that you aren't controlling: timing, the order of async work, unset values, random input, an outside service. Hold it still, then change it on purpose. Until you find it, log a lot and compare good runs with bad ones.
- "Impossible" bugs still happened. Show the failure to whoever doubts it.
- Keep any script that helps you reproduce bugs in the repo.

## Watch it instead of guessing
- Collect detail until only a few causes could explain it.
- Good logs have a time, a place, the value you expected and the value you got. Include requests, return values and inputs.
- Add the logs to the same build that fails, then make it fail again. Extra logging can change timing and hide the bug.
- Use a guess to choose where to look, not what to change. The exception is a likely fix that is quick and harmless.

## Cut the search in half
- Check the middle of the path. Good there means the fault is later. Bad there means it is earlier. Seven checks can cover about a hundred places.
- If you end up at the very edge of where you were looking, look wider.
- Send through a value you can't miss, such as `TEST-1234`, and see where it changes.
- Fix other known bugs and warnings on the way, because they can hide this one. Leave cosmetic clean-up for later.

## One change per try
- Several changes at once can't tell you which one worked.
- No effect? Undo it before the next try.
- Read all the evidence before you touch anything.
- Put a working case beside the failing one: same steps, same build, close in time.
- Ask what changed since it last worked, and compare the two versions. A new change sometimes only uncovers an old mistake. Fix the old mistake too.

## Keep notes
- Write what you did, in order, and what happened. Small details turn out to matter.
- Be exact: which user, which screen, how many, how long.
- Line up the times across logs and services. Use one time zone.

## Question the basics
- Is it running? Is it the build you just made? Is it reading the settings you think it is?
- Did the set-up steps happen: migrations, sample data, flags?
- Test the tool as well: its version, its defaults, the logger, the test itself.

## Ask someone else
- Explaining it out loud often gives you the answer.
- Read the library's docs and known issues again now that you know what to look for.
- Tell people what you saw, not what you think it is, and mention anything odd.
- Experts can be wrong too. Check what they say.

## Prove the fix
- Run the failing steps again.
- Remove the fix and see it fail. Put it back and see it pass.
- A bug that stopped without a fix will come back. If you can't trigger it, add logging that will catch it next time.
- Fix the cause, then fix how it got in.
