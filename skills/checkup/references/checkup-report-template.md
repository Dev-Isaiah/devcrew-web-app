# Checkup report template

Copy everything below the line. Save it as `docs/checkups/YYYY-MM-DD.md` (or wherever the project keeps ops docs). Keep it to about one page; detail lives in tickets.

---

```markdown
# Maintenance checkup: YYYY-MM-DD

- Type: Monthly | Quarterly
- Run by: <name> (with Claude)
- Overall: <one line, e.g. "Healthy, 2 reds: domain renewal and a high-severity package alert">
- Previous checkup: <link> | Reds still open from last time: <count, list>

## Areas

| # | Area | Color | Evidence | Ticket |
|---|---|---|---|---|
| 1 | Dependencies and security updates | Green / Yellow / Red | <e.g. "npm audit: 0 critical, 1 high (in `xyz`, used by checkout)"> | <link> |
| 2 | Tech debt | | | |
| 3 | Monitoring and alerts | | | |
| 4 | Backups | | | |
| 5 | Features nobody uses | | | |
| 6 | Bills and usage limits | | | |
| 7 | Expiring things | | | |
| 8 | Access | | | |
| 9 | Docs and CLAUDE.md | | | |

Green = checked with evidence and fine. Yellow = needs attention within about a month. Red = broken, unsafe, expiring within 30 days, or unknown.

## Red twice in a row
<!-- Any area red at this checkup AND the last one. A human decides: fix now, or accept in writing with an owner. -->
- <area>: <why it's still red> → decision needed from <name>

## Expiry list

| Item | Expires | Owner | Auto-renew | Paid by | Status |
|---|---|---|---|---|---|
| example.com domain | YYYY-MM-DD | <name> | On / Off | <card ending / account> | OK / ticket <link> |
| SSL certificate (example.com) | YYYY-MM-DD | Host (automatic) | On | n/a | OK |
| <API key / token> | YYYY-MM-DD | <name> | n/a | n/a | |
| <free-tier project> | pauses after low activity | <name> | n/a | n/a | |

## Bills and usage

| Service | Last month | This month | Change | Nearest limit (% used) | Spend alert on? |
|---|---|---|---|---|---|
| <host> | $ | $ | % | <e.g. bandwidth 45%> | Yes / No |

## Access review findings
<!-- Names of people and services, not the secrets themselves. Never paste a key here. -->
- <e.g. "Former contractor still a member on the hosting team → remove (human)">
- <e.g. "Admin without 2FA on the registrar → turn on 2FA">

## Tickets created
- <link>: <title> (due YYYY-MM-DD)

## Needs a human decision
- <e.g. "Cancel the unused analytics plan ($19/month)?">

## Quarterly only
- Alert fire drill: <date, result>
- Backup restore drill: <date, scenario, time taken>
- Retro held: <date, link to notes>
- Checklist changes: <what was added or dropped>
```
