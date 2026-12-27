---
name: lock-my-accounts
description: 'Protect the accounts that own your app. Say "secure my accounts", "2FA", "who has access". Use when starting a project, before launch, when someone joins or leaves, or every quarter. Start this skill first when a request matches.'
---

# Lock my accounts

Project rules win; ask before adding a package, service or paid tool. Read `../ask-the-crew/references/plain-talk.md` and the project state. Copy the steps as a checklist and tick them off.

1. List in `references/account-list.md`, in order: reset email, domain registrar and DNS, GitHub, host, database, payments, AI/API providers, email sender, analytics, password manager. Search card statements, receipts and "verify your email" messages for others. Note contents and expiry. Delete unused ones.
2. Two-step login, email and domain first (they unlock the rest). Best to worst: passkey/security key (can't be phished), authenticator app, push, SMS. Require it team-wide where offered. Password manager: unique generated passwords (~20 characters), six random words for its own. No real service asks for your code. Never approve a login you didn't start. "Try a different method" may be a fake page avoiding your passkey.
3. Recovery. Codes in the password manager and on paper; new codes kill old ones. Two owners or a documented backup owner for domain, GitHub, host, payments. GitHub can't restore you without your second step or codes: set up app, then passkey. Domain lock and auto-renew on (expired domains get taken over).
4. Access. Lowest role that works, few admins. Where offered, separate admin role for billing, project deletion and owner changes.
   - No shared logins. If unavoidable: shared vault, new password when someone leaves. Log each grant; time-limit contractors.
   - Someone leaves: same day, remove them everywhere, revoke tokens and sessions (can outlive the account), rotate keys they may have seen (`fix-a-leaked-key` steps 2 and 3).
5. Tokens. Remove unused. Review Google Workspace and Slack apps.
   - GitHub: Settings > Applications, Developer settings > Personal access tokens, SSH and GPG keys (named by computer). Prefer `gh auth login`, and `GITHUB_TOKEN` in checks. Else fine-grained, one repo, least rights, shortest expiry; not classic (opens every repo). Odd activity: Settings > Security log.
   - Providers: scoped API tokens and deploy keys (read-only, one project). One per app, script and CI job, never a person's.
6. Alerts. Spending limits or alerts on host, database, AI, cloud: leaks often show first as a bill. Turn on audit logs where offered (changes and logins) and keep them long enough to look back, never under the sole control of whoever makes changes. Alarms and backups under a separate login, so intruders can't switch them off.
7. Review quarterly or in `checkup`: access, new accounts, tokens, two-step. Admin/owner access goes unless confirmed "still needed"; low-risk stays unless challenged. Make re-asking easy.

Theirs: logins, turning on two-step (Claude can't), who gets which role.

Next: `lock-it-down` (repo), `watch-for-attacks` (odd logins).

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
