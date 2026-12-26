# "How my app works" template (for the owner)

For the person who owns the app and may not code. Save as `docs/how-my-app-works.md`. One page. Update it when a ticket is finished: add or change only the lines that ticket touched.

Rules: no file names, no code words, no tool names except in the "Accounts" table. Say what happens today, never what is planned. Read the code before writing a line; don't guess. No keys, passwords or customer details.

```markdown
# How <app name> works

Last updated: <date>, after ticket <number>

<Two sentences: who uses it, and what they get done.>

## The pages

| Page | Who sees it | What they do there |
|---|---|---|
| Book a time | Anyone signed in | Pick a service, a day and a time |
| My bookings | Each customer, only their own | See the times they booked |

## What happens when <someone does the main thing>

1. The customer picks Thursday at 1:30 and presses Book.
2. The app checks that nobody else has that time.
3. It saves the booking, and the page says "You're booked."
4. The groomer sees it on the Today page.

## The rules the app follows

- <"Two dogs can never get the same time.">
- <"A customer can have 3 bookings at once.">

## What it saves about people

| What | Why | How long |
|---|---|---|
| Name and phone number | So the groomer can call | <1 year after the last visit, or "not decided yet"> |

## Accounts it depends on

| Account | What it's for | If it stops |
|---|---|---|
| <Supabase> | <Keeps the bookings and sign-ins> | <Nobody can sign in or book> |

## Not finished yet

- <Only things people would expect to work today. "The groomer can't cancel a booking in the app. They have to call.">
```
