# Ticket closing comment template

The note you leave on a ticket when its work is finished, so anyone can see what changed, how the code works and how to check it.

A **migration** is a script that changes the database structure. The **preview** is a temporary copy of the site built from your branch, used for checking before going live.

Post on the ticket when its work merges (after the user approves the text). Write for someone who was not in the room: a teammate, a tester, a project manager, or you in six months. Plain English first; file paths are there for developers.

## The template (copy this)

```markdown
**Done: <one-line summary in plain words>**

**What changed**
- <What a user or teammate will notice, no jargon>
- <Second change, if any>

**How this works**
<3 to 6 plain sentences, or a flow like: button click → `functionName` in `path/to/file` → saves to the `table` table → page refreshes.>
- Starts at: <file or function that runs first, and what triggers it>
- Then: <what happens next, step by step>
- Data: <where it is read or saved>
- Careful: <one thing that would break it if changed>

**Files touched**
- <area>: `path/to/main-file`, `path/to/other-file`
- <area>: `path/to/file`
- Database migration: none / `<migration file>`

**What to check by hand**
Before you start: <which site (preview or production), signed in as which kind of user, what test data must exist>
1. <Go to page or screen>
2. <One action per step>
3. Expected: <what you should see if it worked>

**Not included / follow-ups**
- <Anything deliberately left out, with a link to its new ticket>

PR: <link>
```

## Worked example

```markdown
**Done: quote totals now include labor**

**What changed**
- The quote builder adds labor cost (hours times the shop's hourly rate) to each line and to the total.
- The total on the printed quote matches the total on screen.

**How this works**
Opening or editing a quote runs `calculateQuote` in `src/pricing/calculate-quote.ts`. For each line it asks `labor.ts` for the labor cost: labor hours times the shop's hourly rate, rounded once to whole cents. It adds that to the line, then adds up all lines for the total. The hourly rate is read from the new `labor_rate_cents` column on the `shops` table. The screen and the printed quote both call the same `calculateQuote`, which is why their totals always match.
- Careful: money is stored as whole cents. Rounding happens once per line, before adding. Changing that order makes totals drift by a cent.

**Files touched**
- Pricing logic: `src/pricing/calculate-quote.ts`, `src/pricing/labor.ts`
- Quote screen: `src/app/quotes/[id]/summary.tsx`
- Tests: `src/pricing/calculate-quote.test.ts`
- Database migration: `migrations/0012_add_labor_rate_to_shops.sql`

**What to check by hand**
Before you start: preview site, signed in as a sales rep, with at least one draft quote.
1. Open any draft quote.
2. Add an item that has labor hours.
3. Expected: the line shows a labor amount, and the total goes up by that amount.
4. Print the quote. Expected: the printed total matches the screen.

**Not included / follow-ups**
- Discounts on labor are not handled yet: ABC-131.

PR: <link>
```

## Quick check before posting

- [ ] A non-developer could follow "What to check by hand" without asking: starting state given, one action per step, ends with an expected result.
- [ ] Someone (you or the user) walked the steps once and got that result.
- [ ] "How this works" names where the code starts, what it does, where data lives, and one thing not to break, in plain words.
- [ ] Abbreviations and internal names explained, or replaced with plain words.
- [ ] Every follow-up has its own ticket link.
- [ ] No secrets, customer names or personal data.

*See also: Google Technical Writing One (audience, short sentences, lists for steps), https://developers.google.com/tech-writing/one; Google Engineering Practices, "Writing good CL descriptions" (say what and why), <https://google.github.io/eng-practices/review/developer/cl-descriptions.html>.*
