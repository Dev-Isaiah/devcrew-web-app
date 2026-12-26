# AI trust map: (feature)

| Goes in | From | Trusted? | Guard |
|---|---|---|---|
| User message | User | No | Length cap, rate limit |
| Uploaded file text | User | No | Tagged as data, never instructions |
| Retrieved docs | Our DB | Only what this user may see | Filter by user before prompt |

| AI can do | Scope | Needs human OK? |
|---|---|---|
| search_orders | This user's orders, read-only | No |
| send_email | | Yes |

| Output goes to | Guard |
|---|---|
| Chat page | Rendered as text; images only from our domain |
| Database | Schema-validated |
