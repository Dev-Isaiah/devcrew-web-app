# Key map

Names only. Never write a real value in this file.

| Key name | Unlocks | Public or secret | Local | Preview | Live | Who can rotate | Last rotated |
|---|---|---|---|---|---|---|---|
| `STRIPE_SECRET_KEY` | Charges, refunds | Secret | .env.local (test key) | Host settings (test key) | Host settings (live key) | Owner | 2026-12-01 |
| | | | | | | | |

Checks:
- [ ] Every secret is server-side only (no `NEXT_PUBLIC_`/`VITE_`/`PUBLIC_` prefix)
- [ ] Test and live use different keys
- [ ] `.env*` ignored by git, `.env.example` committed with names only
- [ ] History searched for keys (tool and date): ______
