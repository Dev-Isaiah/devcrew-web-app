---
name: checkup
description: 'Run the monthly health check on a live app. Say "monthly checkup", "is the app healthy", "maintenance". Use automatically once a month on any live project. Start this skill first when a request matches.'
---

# Checkup

Not live yet: `ship-it`. Broken now: `its-broken`. Project rules win, including report location. First read `../ask-the-crew/references/plain-talk.md` and the project state.

**When:** monthly on a fixed day (set a recurring calendar event or ticket), even if all seems fine. Every third adds Quarterly. Also if the last was over 5 weeks ago, someone leaves, before a launch or busy season, or after a long untouched stretch.

**Read-only:** never upgrade, rotate keys, delete accounts, change plans or touch production data, so the checkup can't cause an incident. Fix only safe things under 15 minutes with no production change. Ticket the rest to keep it short.

## Steps

Copy the steps as a checklist and tick them off.

1. Gather project state, last report and open `maintenance` tickets.
2. Check every area read-only. Ask the human for what you can't see (billing, registrar, members). Never guess.
3. Color with evidence you saw, such as "14 errors, newest 2 days ago".
   - Green: checked and fine.
   - Yellow: needs attention within about a month. Ticket if wanted.
   - Red: broken, unsafe, expiring within 30 days, couldn't check or no evidence.
   - Red twice in a row: top of the report.
4. Ticket each red now. Search for duplicates first. Start the title with the area ("Expiry: renew example.com"). Add finding, why, skill, due date, label `maintenance`.
5. Write a one-page report from `references/checkup-report-template.md` in `docs/checkups/YYYY-MM-DD.md` or the project's ops docs.
6. Update project state: Last checkup today, Next due in a month, reds needing a human under Open decisions.

## Areas

| Area | Check | Yellow | Red |
|---|---|---|---|
| Dependencies (`update-packages`) | `npm audit`, `npm outdated` (or equivalents), security alerts, update PRs, runtime and framework support | Moderate alerts; 5+ PRs or one over a month old; runtime ends within 6 months | Critical or high alert in used code; runtime ends within 3 months or unsupported by host |
| Tech debt (`clean-up-code`) | List touched this month, top item scheduled, agreed share spent; ask what was annoying to change | Stale, or nothing paid down in 2 cycles | No list, or debt caused a bug or outage |
| Alerts (`set-up-alarms`) | Errors arrived (zero usually means broken); uptime check on the right address; alerts answered (fix or delete ignored ones); recipients right and reachable; 4-week error budget met (if not, fix before features) | Noisy; recipients outdated | No events, uptime check off, alert ignored |
| Backups (`test-backups`) | Newest on schedule; covers database, uploads, settings; agreed retention; restore drill | Drill due within a month | No recent backup, never restored, drill overdue |
| Unused features | Success measures read on time; near-zero use with upkeep | Needs keep, improve or retire decision | Causes bugs, cost or exposure |
| Bills (`watch-my-bill`) | Each service against budget, last month and plan limits; spend alerts or caps; anomaly alerts closed with a note; unused services, seats, disks, databases | Unexplained jump over 20% (loop, bot or leaked key?); usage 80 to 90%; no spend alerts | Over 90%, or an unexplained bill |
| Expiring | List below; auto-renew on with a valid card is green whatever the date | 30 to 60 days, ticket open | Within 30 days with no plan; date unknown; domain within 60 days with auto-renew off |
| Access | Leavers, role changes, new admins, 2FA | More access than needed | Leaver has access or unrotated secrets; admin without 2FA |
| Docs | README setup works (try it or ask); `CLAUDE.md`, project state, tracker and decisions match reality (ask if they disagree; changed decision: `save-a-decision`) | Small drift | Setup fails, or `CLAUDE.md` would cause harm |

**Also monthly** (check only; failed or unchecked lines are red, ticket the fix):
- Totals agree, such as orders and payments (`check-database`).
- Flags have an owner and removal date. After a month at 100%, remove flag and old code.
- Email: spam under 0.1%, low bounces and complaints, only your services in DMARC (`set-up-email-sending`).
- Services and settings list matches what runs.
- Growing data has a clean-up job that ran and won't orphan linked rows.
- Caches have a size cap and expiry; memory is flat.
- Write down and automate this month's hand fixes.
- Risky automation has a limit that slows it and alerts a person.

**Expiry list** (report or `docs/maintenance.md`): domains (`connect-my-domain`), SSL (subdomains too), API keys, tokens, OAuth and webhook secrets, trials, free tiers (note what happens at the limit or when idle), licenses, support plans, payment cards. Domains need auto-renew, a valid card and a registrar email someone reads. Renewals and DNS take days, so set due dates early, at least 2 weeks for keys.

**Access:** list each person, bot and key with level for every service, including registrar, DNS, password manager and shared inboxes. Flag shared logins and unexplained keys. When someone leaves, a human removes access **the same day** and rotates shared secrets they knew. Claude only lists: a wrong change can lock out the team or break the app.

## Quarterly

Monthly list plus:
- Drill every alert: test error, failed uptime check (test page or deployment), backup person reached. Fake an outage; time noticing and undoing.
- Review all access, with owner and purpose. Investigate unknown keys; a human decides on revoking. Ticket secrets past rotation. Keep recovery contacts current, backup codes in the password manager.
- Restore drill, rotating scenario (full, one customer at a point in time, oldest backup). Could you rebuild without your host?
- Plan upgrades due in 6 months. Ticket replacements for important abandoned packages (no release in a year, archived, unanswered security issues). Ask, then remove unused ones, one PR each.
- Re-score debt: close what no longer matters, promote items in code about to change.
- Review feature use and the quarter's bills (plans up or down).
- Blameless whole-team retro. Actions get owner, date, ticket; check last quarter's.
- Ask: How do we know a release works? Can more than one person diagnose? What oddity have we got used to (ticket it)? Can we answer a new user question in minutes? Are we scared to release?
- Count needless alarms and problems users reported first; both should fall.
- Update this checklist: add missed surprises and new services; make always-green areas quarterly.

**Theirs to decide:** final colors, accepting a red, access, key rotation, money, retiring features, scheduling, debt share, the retro.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
