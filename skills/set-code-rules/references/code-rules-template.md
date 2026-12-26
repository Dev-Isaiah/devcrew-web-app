## Code rules

Checked automatically before merge. Follow these in all code, including AI-written code.

| Rule | Checked by |
|---|---|
| Areas only import each other's `index` file; no import loops | boundary check |
| No secrets, keys or personal data in code or logs | secret scanner, review |
| Errors use one shape: `{ error: { code, message } }` | test, review |
| Money in whole cents; dates stored in UTC | test |
| Functions stay simple (complexity under __) | linter |
| Every bug fix adds a test | review checklist |
| | |

**Copy this style:** `<path to one good, real file>` (its weak spot: <one line>)

Paste the ten readable code lines from `readable-code.md` below this table.
