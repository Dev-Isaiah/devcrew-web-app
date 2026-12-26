---
name: checkup
description: 'Run the monthly health check on a live app. Say "monthly checkup", "is the app healthy", "maintenance". Use automatically once a month on any live project.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: site-reliability-engineer
  level: beginner
---

# Checkup

> **In plain English:** A live app is like a car. It runs fine for months, then the oil nobody changed wrecks the engine. This checkup is the regular service: about an hour a month looking at every part that wears out quietly, so small problems get fixed before they turn into emergencies.
>
> **Use it when:** once a month on any project that real people use, plus a longer pass every quarter.
> **You get:** a one-page checkup report (`references/checkup-report-template.md`) with green, yellow or red for each area, and a ticket for every red.
> **Usually takes:** 30 to 60 minutes monthly; 2 to 3 hours quarterly.
> **Phase:** Maintain

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills set a maintenance schedule, a checklist, owners for each area or a place to keep checkup reports, use those. This skill fills the gaps.

**Project state:** Read the project state first, if the project has one. When done, update it: set "Last checkup" under Maintenance to today and "Next due" to about a month out. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- **Monthly**, on a fixed day (for example the first Monday). Set a recurring calendar event or a recurring ticket in the tracker (for example Linear) so it doesn't depend on anyone remembering.
- **Quarterly** (every third checkup): the monthly list plus `references/quarterly-checklist.md` and a retro.
- **Also:** when the project state says the last checkup was more than 5 weeks ago, when someone leaves the team, before a launch or busy season, or after a long stretch where nobody touched the app.

Skip it for projects that aren't live yet (use `ship-it` instead). If something is broken right now, that's an emergency, not a checkup: use `its-broken`.

## How the checkup works

```
Gather → check each area (read-only) → color each area with evidence → ticket the reds → write the report → update project state
```

**The checkup finds and sorts problems. It does not fix everything on the spot.** Why: a checkup that turns into a two-day fix-everything session soon stops happening at all. Fix tiny, low-risk things (under 15 minutes, no production change) right away. Everything else becomes a ticket.

**The checkup is read-only.** Don't upgrade packages, rotate keys, delete accounts, change plans or touch production data while checking. Why: the checkup must never become the incident. Those actions go into tickets, or happen with a human's go-ahead.

### Colors

| Color | Means | What happens |
|---|---|---|
| Green | Checked, with evidence, and fine. | Nothing. Note the evidence. |
| Yellow | Works, but needs attention within about a month (a bill creeping up, a minor update pile, a cert renewing in 45 days). | Note it. Ticket it if the human wants. |
| Red | Broken, unsafe, expiring within 30 days, or **unknown**. | Ticket now. |

**"We couldn't check" counts as red.** Why: an alert nobody can confirm still works protects you exactly as much as no alert. Unknown areas are where surprises live.

**Red twice in a row goes to the top of the report.** Why: a red that survives two checkups means the ticket isn't getting scheduled, and a human needs to decide whether to fix it or knowingly accept it.

### The areas

Walk every area each month. Full items and commands are in `references/monthly-checklist.md`.

| # | Area | The question | Go deeper with |
|---|---|---|---|
| 1 | Dependencies and security updates | Any open security alerts? Update pull requests piling up? Runtime (for example Node.js) near end of life? | `update-packages` |
| 2 | Tech debt | Is the debt list current? Did anything get worse? Is the top item scheduled? | `clean-up-code` |
| 3 | Monitoring and alerts | Did errors and uptime checks actually report this month? Did any alert fire with nobody responding? | `set-up-alarms` |
| 4 | Backups | Did backups run on schedule? Is the last restore drill within its schedule? | `test-backups` |
| 5 | Features nobody uses | Any feature with close to zero use that still costs upkeep? | this skill |
| 6 | Bills and usage limits | Did any bill jump? Is any service near a plan or free-tier limit? Are spend alerts set? | this skill |
| 7 | Expiring things | Domains, SSL certificates, API keys, free-tier pauses, trials, the card on file. | this skill |
| 8 | Access | Who has admin, keys or logins? Anyone who left or no longer needs it? | this skill |
| 9 | Docs and `CLAUDE.md` | Do setup steps still work? Does `CLAUDE.md` match how the project really works? Is the project state true? | this skill |

Quarterly adds: a retro, a fire drill for every alert, a full access review, a backup restore drill, and a look at whether this checklist itself still fits. See `references/quarterly-checklist.md`.

### Bills and usage limits

- Compare each paid service's bill with last month. A jump of more than about 20% with no known reason is yellow until someone explains it. Why: a runaway loop, a bot or a leaked key often shows up on the bill before anywhere else.
- Check usage against plan limits (database size, bandwidth, function runs, emails sent, seats). Anything above 80% of a limit is yellow; above 90% is red.
- Make sure spend alerts or caps are switched on where the host offers them (for example Vercel's spend management). Why: a surprise bill is easier to prevent than to argue about.
- List services you pay for but no longer use. Cancelling is a human decision.

### Expiring things

Keep one **expiry list** (in the checkup report or `docs/maintenance.md`): item, expiry date, who owns it, auto-renew on or off, which card or account pays.

| Thing | Why it bites | Rule |
|---|---|---|
| Domain names | When a domain lapses, the website and email stop together, and after the grace period someone else can buy it. | Auto-renew on. Card on file not expired. Registrar contact email is one someone reads. Red if it expires within 60 days with auto-renew off. |
| SSL certificates | An expired certificate shows visitors a scary warning and many will leave. | Hosts like Vercel usually renew automatically; still check custom domains and any certificate you manage yourself. Red within 30 days. |
| API keys and tokens | Some expire on a fixed date (many personal access tokens do), and the feature using them breaks silently. | Record expiry dates. Ticket the renewal at least 2 weeks before. |
| Free tiers and trials | Some free plans pause after low activity (Supabase free projects can pause after about a week of little use). A trial ending can switch off a feature. | Note which projects are on free plans and what happens at the limit. |
| Payment card on file | An expired card can quietly stop renewals and paid plans. | Check the expiry month of every card that pays for the project. |

Set the ticket's due date **before** the expiry date, not on it. Why: renewals and DNS changes can take days, and the person who can pay might be away.

### Access review

1. List every place with project access: code host (GitHub), hosting (Vercel), database (Supabase), tracker (Linear), domain registrar, email and DNS provider, error tracker, payment provider, password manager, shared inboxes.
2. For each, list who has access and at what level (admin, member, read-only), plus any API keys, deploy keys or bot accounts.
3. Flag: people who left, people with admin who don't need it, accounts with no two-factor login (2FA), shared logins, keys nobody can explain.
4. Anyone who left: remove access **the same day**, and replace (rotate) every shared secret they knew. Why: an old account is an open door that nobody is watching, and a removed person can still use a password or key they remember.

Claude lists findings. A human removes people and rotates keys. Why: removing the wrong account or rotating a key mid-day can lock out the team or take the app down, so a person picks the moment.

## Workflow

Copy this checklist into the response and tick it off:

```
Checkup progress:
- [ ] 1 Read project state, the last checkup report and open maintenance tickets
- [ ] 2 Walked every area in references/monthly-checklist.md (plus quarterly if due)
- [ ] 3 Colored each area green / yellow / red, with evidence
- [ ] 4 Searched the tracker for duplicates, then drafted a ticket for every red
- [ ] 5 Wrote the report with references/checkup-report-template.md
- [ ] 6 Updated the project state (Last checkup, Next due)
```

1. **Gather.** Read the project state, the last checkup report and any open tickets labeled maintenance. Note every red from last time that is still open.
2. **Check what you can see yourself.** Run read-only commands (`npm outdated`, `npm audit`), read config files (`.nvmrc`, `package.json` engines, `.github/dependabot.yml`), and use connected tools read-only (host, database, error tracker, tracker). For what Claude can't see (billing pages, the domain registrar, team member lists), ask the human a short, specific list of questions. Never guess an answer.
3. **Color with evidence.** Write what you saw, not what you assume. "Green: error tracker received 14 events this month, newest 2 days ago." No evidence means red (unknown).
4. **Ticket the reds.** One ticket per red. Title starts with the area ("Expiry: renew example.com before 2026-12-01"). Include what was found, why it matters, the suggested skill, and a due date. Label it `maintenance`. Search first so you don't file duplicates.
5. **Write the report.** Use `references/checkup-report-template.md`. Save it where the project keeps ops docs (for example `docs/checkups/YYYY-MM-DD.md`; ask if unclear).
6. **Update project state.** "Last checkup" = today, "Next due" = about a month out, and mention any red that needs a human decision under Open decisions.

## More lines for the monthly list

| Line | Green when | If red |
|---|---|---|
| Error budget | Within budget for the last 4 weeks | Fix what breaks most before adding features |
| Alerts | Every page last month was real; none silent | `set-up-alarms` |
| Bill | This month within budget; anomaly alerts closed with a note | `watch-my-bill` |
| Totals agree | Orders match payments, bookings match customers, storage files match their rows | `check-database` |
| Forgotten resources | No old preview databases, unattached disks, unused seats | `watch-my-bill` cleanup |
| Certificates and domain | Auto-renew on; nothing expires in 30 days | `connect-my-domain` |
| Feature flags | No flag at 100% for over a month; each has an owner and removal date | Remove the old flag and the code behind it |
| Email reputation | Postmaster spam rate under 0.1%; bounces and complaints low; DMARC reports show only your services | `set-up-email-sending` |
| Setup inventory | Matches what's running | Update the list of services and settings |
| Runtime support | Node.js (or other runtime) version still supported by the host | `update-packages` |
| Nothing piles up | Every growing pile (old rows, sessions, uploads, logs, cache keys) has a job that cleans it, and the job ran this month. Purge code checks for linked rows it would orphan | Add a scheduled clean-up job |
| Caches have limits | Each cache has a size cap and an expiry; memory use is flat, not creeping up | Add a cap. Unlimited caches are the usual cause of memory leaks and "restart it every day" |
| No hand fixes | Nobody had to log in and fix things by hand (restart, clear disk, rerun a job) this month | Write down each hand fix and automate it. The goal is a release cycle with no human hands |
| Automation has brakes | Anything automatic that can do damage (autoscaling, bulk delete, auto-block, auto-shutdown) has a limit and alerts a person when it acts a lot | Add a limit that slows it down the further it goes past normal |

Quarterly add: restore test (`test-backups`), one fire drill (fake an outage and time how long it takes to notice and undo), and a check that you could rebuild the app if you lost your host.
**Five honest questions, once a quarter:**
1. After a release, how do we know it works?
2. Can more than one person find out what went wrong?
3. What odd thing have we just got used to? Make it a ticket.
4. Could we answer a brand-new question about our users in a few minutes?
5. Are we scared to release?

Also count two things: alarms that rang and needed nothing, and problems a user told us about before any alarm did. Both should go down.

## Output

The checkup report: date, who ran it, a one-line overall verdict, the color table with evidence, the expiry list, the access review findings, the tickets created, and anything that needs a human decision. Keep it to one page. Detail goes in tickets.

## Common mistakes

- **Only checking what's easy to see.** Bills, domains and access live outside the code, so they are the ones that get forgotten.
- **Marking green without evidence.** "Sentry is set up" is not the same as "Sentry received errors this month".
- **Fixing everything during the checkup.** The checkup gets long, then gets skipped.
- **Doing risky things during the checkup.** Upgrades and key changes need their own ticket, test and timing.
- **Tickets with no due date.** Expiry tickets especially need a date before the deadline.
- **Skipping the checkup when things seem fine.** Quiet months are exactly when things expire unnoticed.
- **Keeping the expiry list in someone's head.** When that person is on vacation, the domain still expires.

## Stays human

Claude checks, colors, drafts tickets and writes the report; people decide:
- Final colors, and whether a red is fixed or knowingly accepted (in writing, with an owner).
- Removing anyone's access, and rotating keys or passwords.
- Anything that spends or saves money: renewing, upgrading, downgrading or cancelling a plan.
- Retiring a feature.
- Which tickets get scheduled, and when.
- The quarterly retro itself: it's people talking to each other.

## Next step

Reds about packages → `update-packages`. Reds about messy code → `clean-up-code`. Alerts silent or untested → `set-up-alarms`. Backup drill overdue → `test-backups`.
Bill or cleanup reds → `watch-my-bill`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
