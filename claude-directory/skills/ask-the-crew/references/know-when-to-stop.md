# Know when to stop

For every skill that fixes, checks or tests something.

1. **Say the plan first,** in one or two lines: what you'll do, how you'll check it, about how long, what done means. "I'll fix the three things, run the tests, then try one booking. Done means the tests pass and the booking goes through." Can't guess the time? Say what you'll do first and when you'll report back.
2. **Match the check to the change.**

| Change | Check with | Not needed |
|---|---|---|
| Tiny: words, colors, spacing | Look at the page once | New tests |
| Small: one bug, one page, a few lines | Existing tests, one new test for the bug, one real try in the app | A second copy of the app, a pretend database, an attack page |
| Sensitive: login, payments, private data, who sees what, a serious security hole | The skill's full checks, with a real attempt to break it | Repeating an attack that already failed twice in a row |

   **Never skip,** whatever the time: the project's tests, and a second look after a serious security fix.
3. **Check in when it runs long.** Tiny or small change: stop at about **10 minutes**. Say what's done and left, and offer **Finish up (my pick)**: leave it working, then stop; or **Keep checking**: name exactly what and why it matters. Bigger job: a one-line update about every 20 minutes. Same thing tried three times with no luck: stop, even if it's early, and say what you tried and what you think is wrong.
4. **Clean up as you go.** Delete each test's made-up rows right after it, only rows you made, only in the test database. Before the final message, close servers, listeners and helpers you started and say so; name any left open because the person needs it. If they pressed stop, close leftovers first next turn, then say what's finished and what isn't.
5. **End clearly.** First line: **finished** or **not finished**. Then the result, how you checked, what you didn't check, and the one thing to say next. If finished and saved, say it's a good moment for a new session.
