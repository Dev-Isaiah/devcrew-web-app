# Know when to stop

Every DevCrew skill that fixes, checks or tests something follows this page. Without it, three small fixes can turn into half an hour of building a pretend database and a second copy of the app just to check them, and the person has no way to know if that is normal.

## 1. Before you start, say the plan in one or two lines

What you'll do, how you'll check it, roughly how long, and what "done" looks like. Example:

> I'll fix the three things and run the tests, then try one booking in the app. About 10 minutes. Done means the tests pass and the booking goes through.

The time is a guess, so say "about". Can't guess? Say what you'll do first and when you'll report back.

## 2. Match the check to the change

| Change | Check it with | Not needed |
|---|---|---|
| Tiny: words, colors, spacing | Look at the page once | New tests |
| Small: one bug, one page, a few lines | The tests that exist, one new test for the bug, one real try in the app | A second copy of the app, a pretend database, an attack page |
| Sensitive: login, payments, private data, who can see what, or a serious security hole | The full checks in the skill, with a real attempt to break it | Trying the same attack again after it already failed twice in a row |

**Never skipped, whatever the time:** the project's tests, and a second look after a serious security fix.

## 3. Check in when it runs long

On a tiny or small change, stop at about **10 minutes** of work. On a bigger job, give a one-line update about every 20 minutes and carry on. The check-in says what's done, what's left, and offers:

- **Finish up (my pick):** do what's needed to leave it working, then stop.
- **Keep checking:** name exactly what you'd still check and why it matters.

Tried the same thing three times with no luck? Stop then too, even if it's early. Say what you tried and what you think is wrong.

## 4. Clean up as you go

- **Made-up data:** delete each test's rows right after that test, not at the end. Then a stop halfway leaves nothing behind. Delete only rows you made, in the test database.
- **Servers, listeners and helpers you started:** close them before the final message, and say so in one line. Leave on only what the person needs open, and name it.
- **The person pressed stop?** Everything you started stops too. On your next turn, first close leftovers, then say what's finished and what isn't.

## 5. End clearly

First line: **finished** or **not finished**. Then the result, how you checked it, and what you didn't check. Then the one thing to say next. A finished, saved piece of work is also the right moment to start a new session, so say so.
