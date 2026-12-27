# Pull request template

To make it the default, save as `.github/pull_request_template.md` (on the default branch) or `.gitlab/merge_request_templates/Default.md`.

```markdown
## What changed
- <1 to 5 plain bullets people will notice>

## Why
<problem or goal, decision record>

Closes ABC-123 <!-- partial: Ref -->

## Review focus

## Testing
- Automated: `<command>`: <result>
- Manual steps:

## Screenshots
<!-- Test data only -->
| Before | After |
|---|---|
| | |

## Weak spots

## Risk and rollback
- Risk level: Low / Medium / High
- What could break, who would notice:
- Database migration: None / <file>, reversible? Yes / No
- Config or env changes: None / <name>
- Rollback plan:

## Docs
- Who is affected:
- Docs now wrong:
- New docs needed:
- [ ] Docs changed here, or not needed: <reason>
- [ ] Breaking change has a deprecation note
```
