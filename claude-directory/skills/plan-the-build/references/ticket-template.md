# Ticket template

```markdown
**Title:** <verb + outcome>
**In one sentence:** <what it does, for a non-coder; only what is being built>

**Steps for you:**
1. Open a new session and type: Start ticket <number>
2. When Claude says it's ready, <one thing to do in the app>.
3. Look for <exact words or thing>.

**You see it:** Ticket <number> is finished. Close the session.
**You don't see it:** Type "<what to say>".

---- For Claude, below this line ----

**Build with:** <1 to 3 skills, in order>
**Why:** Finish-line item "<item>" of milestone <name>.
**What "done" looks like (acceptance criteria):**
- [ ] Given <state>, when <someone does X>, then <they see Y>.
**Not in this ticket:** <wrong assumptions>
**Owner:** <one name>
**Size:** <half day | 1 day | 2 days>
**Risk size:** Tiny | Normal | Sensitive (login, permissions, personal data, money, which customer sees what)
**Must-have or ~nice-to-have:** <must | ~nice>
**Blocked by:** <IDs or "none">
**Notes / links:** <flow, decision records, user quotes>
```

No finish-line link: probably Later. Criteria: 2 to 5 checks to try by hand, results not code, at least one "what if it goes wrong". Risk size sets the checks ("Match checks to risk" in `ask-the-crew`); keep them out of Build with.

**Build with:** forms `build-a-form`; showing saved things `load-data-on-screens`; sign up, sign in, reset `add-login`; new kind of thing to save `add-a-table`; saving or changing on the server `build-an-endpoint`; emails `set-up-email-sending`; owner's admin page `plan-permissions`, then `load-data-on-screens`; outside service `connect-a-service`; else see `ask-the-crew`.

**Too big?** Split, in order: user step, case (normal path, then errors), data type, fake then real. Or good/better/best. Else a spike.

**Bugs, add:** numbered steps from a known start, expected vs actual, how bad (blocks milestone, annoying, cosmetic). Production down or data exposed: `its-broken`, not a ticket.
