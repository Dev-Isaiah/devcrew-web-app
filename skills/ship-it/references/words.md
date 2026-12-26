# Words you'll see: Ship it

Plain meanings for the terms this skill uses. Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| CI (continuous integration) | The robot that runs lint, type checks and tests on every push. "CI green" means all of them passed. |
| Deploy vs release | Deploy: new code is on the servers. Release: users can actually see the feature. They can happen at different times. |
| Feature flag | An on/off switch for a feature that you flip without a new deploy. Like a light switch for one room. |
| Migration | A script that changes the database structure (add a table, add a column). |
| Rollback | Putting the previous working version back. |
| Environment variable | A setting stored outside the code, such as an API key or database address. Each environment has its own values. |
| Smoke test | A quick "does it turn on?" check right after deploy. Named after switching on new electronics and checking for smoke. |
| Bake time (bake period) | How long someone watches production after a deploy before calling it done. |
| Fix forward | Shipping a new fix instead of rolling back. |
