# Ticket template

One ticket = one outcome, one owner, one Claude session, 1 to 2 days at most. Copy into the tracker (for example as a Linear issue template). Keep it short; the person building it fills gaps by asking, not by guessing.

---

```markdown
**Title:** <Verb + outcome, e.g. "Show an empty state on the dashboard">
<!-- Short and scannable. Starts with a verb. Says what will be true when it's done. -->

**In one sentence:** <what this page or part does, for someone who doesn't code>
<!-- "On this page, a customer picks a service, a day and a time, then presses Book."
     Say only what is being built. Never "this works, but that doesn't". -->

**Steps for you:**
1. Open a new session and type: Start ticket <number>
2. When Claude says it's ready, <one thing to do in the app>.
3. Look for <the exact words or thing they should see>.

**You see it:** Ticket <number> is finished. Close the session.
**You don't see it:** Type "<what to say>".

---- For Claude, below this line ----

**Build with:** <the skills to start, in order, e.g. `build-a-form`, then `write-screen-text`>
<!-- Pick from the "Build with" table below. This is how the right skill starts in the middle of a build. -->

**Why:** Finish-line item "<copy the item>" of milestone <name>.
<!-- If you can't link it to the milestone's finish line, it probably belongs in "Later". -->

**What "done" looks like (acceptance criteria):**
<!-- 2 to 5 checks a person can try by hand. Describe the result, not the code.
     Include at least one "what if it goes wrong" check. -->
- [ ] Given <starting state>, when <someone does X>, then <they see Y>.
- [ ] <e.g. "A new user with no projects sees 'No projects yet' and a Create button">
- [ ] <e.g. "If loading fails, they see an error message and a Retry button, not a blank page">

**Not in this ticket:** <things someone might assume are included but aren't>

**Owner:** <one name>
**Size:** <half day | 1 day | 2 days>  <!-- Bigger than 2 days: split it. -->
**Risk size:** Tiny | Normal | Sensitive (login, permissions, personal data, money, which customer sees what)
<!-- Tells the builder which checks to run. See "Match checks to risk" in the ask-the-crew skill. -->
**Must-have or ~nice-to-have:** <must | ~nice>
**Blocked by:** <ticket IDs, or "none">
**Notes / links:** <screen flow, decision record, related tickets, user quotes in their own words>
```

---

## Which skills go on the "Build with" line

Name the 1 to 3 that do the building. The checks come from "Risk size", so don't list those here.

| The ticket builds | Build with |
|---|---|
| A page or box where people type or choose something | `build-a-form` |
| A page that shows saved things: a list, today's bookings, a profile | `load-data-on-screens` |
| Sign up, sign in, password reset (always one ticket together) | `add-login` |
| A new kind of thing to save | `add-a-table` |
| Saving or changing something on the server | `build-an-endpoint` |
| Emails that must arrive | `set-up-email-sending` |
| A page for the owner to manage things | `plan-permissions`, then `load-data-on-screens` |
| Anything that talks to an outside service | `connect-a-service` |
| Anything else | Look it up in the ask-the-crew skill's `references/pick-a-skill.md` |

A page can need two. A booking page shows open times and takes a choice: `load-data-on-screens`, then `build-a-form`.

## Good and bad examples

| Part | Weak | Strong |
|---|---|---|
| Title | "Auth" | "Let a new user sign up with email and password" |
| In one sentence | "Implements the booking flow end to end" | "On this page, a customer picks a service, a day and a time, then presses Book." |
| Steps for you | "Check it yourself" | "Open your app and book a bath. Look for the words 'You're booked.'" |
| Why | "Needed" | "Finish-line item 1: a new user can sign up and see their dashboard" |
| Acceptance criterion | "Signup works" | "Signing up with an email already in use shows 'That email already has an account' and a Log in link" |
| Acceptance criterion | "Use Supabase auth" | (That's a decision, not a check. Put it in a decision record, link it in Notes.) |
| Size | "1 week" | Split: "sign-up form + account created" (1 day), "duplicate email and weak password errors" (1 day), "welcome email" (half day) |

## Splitting a ticket that's too big

Try these in order:
1. **By user step:** sign up → confirm email → first login.
2. **By case:** the normal path first, then errors and edge cases.
3. **By data:** one kind of item first (for example only text posts, images later).
4. **By "fake it first":** hard-coded or manual version first, real version next ticket.

Still can't size it? Make a **spike**: a ticket with a fixed time box (say half a day) whose output is a decision or a plan, not shipped code.

## Bug tickets

Same template, plus:
- **Steps to reproduce:** numbered, from a known starting state.
- **Expected vs actual.**
- **How bad:** blocks the milestone / annoying / cosmetic. Production down or data exposed is not a ticket: run `its-broken`.
