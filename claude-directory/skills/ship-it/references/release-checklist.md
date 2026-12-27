# Release checklist

Claude fills what it sees; people tick the rest.

Release / PR: __ Repo: __ Date: __ Author: __ Watching: __ Until: __

## A. Before merging
- [ ] CI, verify, preview and main path pass; test removals explained
- [ ] Migration safe for live build, or none; staging and production lists match; timed: __
- [ ] New tables have tested access rules; env set, no secrets exposed
- [ ] Flag: __ Old code back by: __ Not undone: __ Data fix: __

## B. After merging
- [ ] Deployed at: __ Smoke test passed
- [ ] Watched 15+ minutes (30+ for migrations, pricing, permissions); if worse, flag off or roll back first, investigate second
- [ ] Auto deploys back on after rollback

## C. Real users
- [ ] Staging end-to-end tests pass; no open critical security items
- [ ] Recent restore drill; runbook names who talks to customers
- [ ] Plain release notes; customer contact told when
- [ ] Someone who can roll back is there all day

First launch or new service ("no" means discuss):
- [ ] Few, useful alerts beat customers to failure
- [ ] No hand steps in deploy or rollback; docs let others run and fix it
- [ ] Known bugs, with severity, accepted by a person
- [ ] Payment, personal or regulated data: a person confirms what applies (`legal-check`)

Sign-off (name, OK?): Builder __ Customer contact (real users) __
