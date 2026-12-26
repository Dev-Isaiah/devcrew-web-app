---
name: lock-my-accounts
description: 'Protect the accounts that own your app. Say "secure my accounts", "2FA", "who has access". Use when starting a project, before launch, when someone joins or leaves, or every quarter.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: cloud-security-engineer
  level: basic
---

# Lock my accounts

> **In plain English:** Your app is only as safe as the logins that control it. If someone gets into your email, they can reset every other password; if they get your domain, they get your users. This skill puts a second lock on each of those doors and checks who else has a key.
>
> **Use it when:** at the start, before launch, when people join or leave, and every three months.
> **You get:** every important account with two-step login, safe recovery, the right people and no stale tokens, listed in `references/account-list.md`.
> **Usually takes:** 30 to 60 minutes the first time, 15 minutes per quarterly review.
> **Phase:** Plan, then Maintain (Lock 3: contain it)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Don't add a package, service or paid tool without asking. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Workflow

Copy this checklist into the response and tick it off:

```
Lock my accounts progress:
- [ ] 1. List the accounts that own the app
- [ ] 2. Two-step login on each, email and domain first
- [ ] 3. Recovery that can't be lost or stolen
- [ ] 4. Right people, right access
- [ ] 5. Clean up tokens and connected apps
- [ ] 6. Billing alerts and audit logs
- [ ] 7. Save the list; set the quarterly review
```

### 1. The list

Fill `references/account-list.md`. Order by blast radius: the **email** that receives password resets for everything, the **domain registrar and DNS**, **GitHub**, the **host**, the **database**, **payments**, AI and other API providers, email-sending service, analytics, the password manager itself.

**Find the ones you forgot:** look through your card statements and receipts for every tech service you pay for, then search the reset email for "welcome" and "verify your email" to catch free ones. A forgotten account still has your data and old keys in it. Inside each account, also list what it holds (projects, databases, storage buckets, domains, SSL certificates) so nothing is left open or left to expire. Delete what you no longer use: it cuts risk and the bill.

### 2. Two-step login

Best to worst: **passkey or security key** (can't be phished, because it checks which site it's talking to), then an **authenticator app** (6-digit codes; can be phished by a fake login page), then push "approve?" prompts (attackers spam them until you tap yes), and **SMS last** (phone numbers get stolen by SIM swaps). Use SMS only if nothing else is offered. Email and registrar first, because they can unlock the rest. Use a password manager with a unique, generated password per account (about 20 characters). The one password you must remember, for the password manager itself, is a passphrase of six random words.

**Watch for tricks:** no real service calls or texts asking for your code. A login page that says "that didn't work, try a different method" may be a fake trying to get you off your passkey. Never approve a login prompt you didn't start. Where the service allows, **require** two-step login for everyone in the team or organization.

### 3. Recovery

Save recovery codes in the password manager **and** offline (printed, somewhere safe). For accounts that hold the business (domain, GitHub organization, host, payments), have two owners or a documented backup owner, so losing one phone or one person doesn't lock you out. **GitHub can't let you back in** if you lose both your second step and your recovery codes. Set up two ways in (an authenticator app, then a passkey). Made new codes? Save them: the old set stops working. Turn on the registrar's domain lock and auto-renew. An expired domain is an easy takeover.

### 4. Right access (least privilege)

- Each person gets the lowest role that does their job; admin for as few people as possible.
- No shared logins. Each person has their own, so you can remove one without changing everyone's, and logs show who did what. If a shared login truly can't be avoided, keep it in a shared password-manager vault and change the password whenever someone leaves.
- Use a separate admin role or account for dangerous jobs (billing, deleting projects, changing owners) when the service offers it; day to day, work in a lower role.
- Split power: the person who can change things shouldn't be the only one who can see or delete the audit log.
- Write down each grant: who asked, who said yes, the date. A line in the account list is enough for a small team.
- Contractors get time-limited access and are removed when done.
- Someone leaves: remove them from every account on the list the same day, **revoke their tokens and sessions** (deleting a person doesn't always kill tokens or "remember me" logins they already have), then rotate any key they could have seen (`fix-a-leaked-key` steps 2 and 3).

### 5. Tokens and connected apps

- GitHub: Settings → Applications (connected OAuth and GitHub Apps) and Developer settings → Personal access tokens. Remove anything unused, including old computers under **SSH and GPG keys** (name each key after its computer, so you know which to delete). **Best token is no token:** `gh auth login` on your computer, and the built-in `GITHUB_TOKEN` inside checks. Need one anyway? Fine-grained, one repo, only the rights it needs, shortest expiry. The older "classic" kind opens every repo you can reach. Something looks odd? **Settings → Security log** shows who did what.
- Host, database and API providers: list API tokens and deploy keys; delete unused; prefer scoped keys (read-only, one project) over all-powerful ones.
- Robots count too. Each app, script and CI job gets its own key with only what it needs, never a person's login or the owner key.
- Third-party apps connected to Google Workspace or Slack: review and remove.

### 6. Billing alerts and audit logs

Spending limits or alerts on the host, database, AI providers and cloud accounts: a leaked key or attack often shows up first as a bill. Turn on audit logs where offered (who changed what, who logged in) and keep them long enough to look back after a problem (`watch-for-attacks`).

### 7. Save and review

Save the list (no passwords in it). Every quarter, or during `checkup`: who has access, any new accounts, unused tokens, two-step login still on.

For admin and owner access, use **keep only if confirmed**: each person's access is removed unless someone says "still needed." For low-risk access, "keep unless someone objects" is fine. Make it easy to ask for access again, or people will hoard it.

## Common mistakes

- **Two-step login everywhere except the email account** that resets everything.
- **One owner, one phone.** Phone lost, business locked out.
- **Old teammates and contractors** still on GitHub or the host.
- **Classic all-powerful tokens** with no expiry.
- **No billing alerts.**
- **Removing the person but not their tokens.** Old tokens and logged-in sessions keep working.
- **Accounts nobody uses left open.** Close them. An account you forgot is one you won't notice being broken into.
- **Alarms and backups in the same account as the app.** Someone who gets in can switch off both. Keep them somewhere with its own login.
- **Trusting SMS codes** for the email or domain account.
- **An app or CI job using the owner's personal key.**

## Stays human

- Logging in and turning on two-step login (Claude can't).
- Who gets which role.

## Next step

- Repo guards → `lock-it-down`.
- A key a former teammate saw → `fix-a-leaked-key`.
- Watch for odd logins → `watch-for-attacks`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
