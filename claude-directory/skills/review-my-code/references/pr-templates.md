# PR templates

Single: `.github/pull_request_template.md`. Per kind: `.github/PULL_REQUEST_TEMPLATE/`, picked with `?template=bug-fix.md` on the new-PR link. Works once on main. Delete unused sections.

## feature.md
```md
## What is it?
## Use cases
## Why now?
## How does it work?
## Done when
## How to check it (steps, tests, screenshot or preview)
## Options we skipped
## Could it break something?
- [ ] Ticket linked
- [ ] Tests added, docs updated
```

## bug-fix.md
```md
## What was wrong?
## How to make it happen
## Root cause
## The fix
## How it was tested (before/after, steps)
## What else it could affect
- [ ] Ticket linked, docs updated
- [ ] Bug gone locally
- [ ] Test fails without the fix
```

## docs.md
```md
## What changes?
## Why?
## Pages affected
## Before and after, preview
- [ ] Spelling checked, links work
- [ ] Matches the app today
```
