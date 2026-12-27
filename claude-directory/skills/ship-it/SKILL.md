---
name: ship-it
description: 'Check a change before real users get it. Say "ship it", "deploy", "go live", "is it safe to release". Use automatically before merging to the main branch, a release or a deploy. Start this skill first, before you read code, whenever the user asks if their app is ready or safe to put online.'
---

# Ship it

Changes that never deploy need only CI. Project rules win, including bake time. Read `../ask-the-crew/references/plain-talk.md` and the project state (project state; update when done).

You may read deploy status, logs, migration lists and env names, never values. In production, never deploy, migrate or change secrets unless asked for exactly that.

Copy the steps as a checklist and tick them off only with evidence. Paste A and B of `references/release-checklist.md` into PRs to main; add C before real users.

1. **CI and verify command green** on the final commit. Stop and ask about unexplained test deletions, skips or loosening. Suggest splitting big changes. Test new flags on and off.
2. **Migrations:** local (fake or seed data only), then staging with an app test, never production first.
   - The live build must still work after (code rollback doesn't undo the database), and new code must read old data (both run mid-deploy). Else split the release (`deploy-automatically` rule 5).
   - Ship additions first, apart from code that needs them. Drops, renames, type changes, NOT NULL and foreign keys wait for a release after old code is gone.
   - Time them on scrubbed, messy, production-size data (big tables can lock), or ask the largest table's size.
3. **Open the deployed preview.** Click every changed screen and money or data path. Check someone, owner included, can really do what screens promise ("call us to cancel"); a gap is a must-fix. Search for `NEEDS:` and "lorem". Check its settings use non-production data and keys. Use production's pipeline; record hand-made changes in the repo or config list first.
4. **Set secrets and config** per environment, production values only in production. Keep secrets out of the diff, PR, logs, screenshots and browser. Config changes pass this gate too; hosts like Vercel then need a redeploy. New pay-by-use service: alert first (`watch-my-bill`).
5. **Write the rollback plan:** how old code returns, what that doesn't undo (database, env, new data) and the data fix (written, or copy rows from a separate restore: `test-backups`). Vercel Instant Rollback pauses auto deploys and restores old env values, even leaked keys: check first. List ways back that apply, in order: (1) flag off (suggest one, starting off, for risks like checkout, pricing, permissions); (2) roll back; (3) fix forward, only if tests, deploy and monitoring confirm it in minutes.
6. **Before merging, agree** a named watcher, time window and trigger: "if the error rate rises or the main action fails, turn off the flag or roll back first, investigate second." If nothing would show failure, `set-up-alarms` before real users. One rollout at a time, never ending unwatched at night or weekends, just before the only person able to roll back leaves, or at a bad business time.
7. **After deploy,** note the time. Smoke test the database, outside services, file storage and one harmless test-account action. If it fails, roll back; don't debug live. Check `noindex` and `robots.txt` don't block search. That day, use it as a user would.
8. **Watch production until it works:** errors, slowness, traffic, main action and the feature's numbers. Open flags to the team, a few users, then everyone, watching between.
9. **Re-check:** fix any box without evidence.

**Report in chat.** Start "No, not for real customers yet" or "Yes, it's safe to ship." "Not yet" is fine. Then:
1. Top 1 to 3 must-fixes, one plain line each; rest under "Also before launch".
2. Undo, even if not online yet or the answer is "not ready yet". If ready, say: "If an update goes wrong, we put yesterday's version back from <host>. It takes about a minute. It doesn't undo changes to saved data."
3. What wasn't checked.
4. The exact words to say next.

**Theirs to decide:** merging, promoting, rollback, pausing production, production secrets, accepting unticked boxes and why, timing, telling customers, paying.

If it broke: `its-broken`, then add forgettable lessons to the checklist.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
