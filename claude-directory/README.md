# DevCrew: Web App

DevCrew is a set of 82 skills that help Claude build a web app with you. It covers the whole job, including the parts people forget until something breaks, like backups, spam sign-ups and surprise hosting bills.

It's made for people who are new to this. You ask for what you want in your own words, and it explains things without assuming you already know the terms. Everything it builds runs in a browser, on phones and computers.

## Start here

Open your project and say "where do I start?" It looks at what you have so far and tells you what to do next. If you already know what you want, just ask for it:

- "I have an idea for a web app. Is it worth building?"
- "Add login."
- "Is my app safe to put online?"

There are four reviewers too: `screen-reviewer`, `security-guard`, `ship-checker` and `test-writer`. They check work they didn't build themselves.

## This version and the one on GitHub

Both have the same 82 skills. The ones here are written shorter, and this version comes with no scripts, only written instructions. The [GitHub version](https://github.com/Dev-Isaiah/devcrew-web-app) also has a safety guard, which stops Claude from opening files that hold your real keys and from running a few dangerous commands. Install one or the other, not both.

## What it reads and sends

DevCrew has no server and no account, so nothing comes to me. Claude does the work in your project, using accounts you already have.

Some jobs involve personal details. If a customer asks for a copy of their data, `handle-data-requests` has Claude look them up in your app and keep a log of the request. `talk-to-users` keeps a private list of who you interviewed. Those records stay in your own project and accounts.

Depending on what you ask for, Claude may also send things to services you use:

- GitHub gets your code, pull requests and repo settings.
- npm gets the names and versions of your packages, to install them or check for known security holes. Claude may look a package up on osv.dev or scorecard.dev too.
- Your hosting company and database, such as Vercel or Supabase, get your app, its settings and its database changes.
- Your task tracker, such as Linear, gets your plan and tickets if you've connected it.
- Speed and accessibility checkers, such as PageSpeed Insights, get the address of the page you're testing.

The [privacy page](https://dev-isaiah.github.io/devcrew-web-app/privacy.html) covers the rest, including the help site.

## Good to know

If your project has its own rules, those win. The skills are written to ask you before they put anything live, spend money, delete real data or message your users. The security skills catch a lot, but they can't promise your app is safe, and `legal-check` doesn't replace a lawyer.

The [help site](https://dev-isaiah.github.io/devcrew-web-app/) has first steps, what to say and common questions. Something not working? [Tell me what happened](https://github.com/Dev-Isaiah/devcrew-web-app/issues/new/choose).

## License

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah).

DevCrew is licensed under the PolyForm Shield License 1.0.0, with additional permissions. The [LICENSE](LICENSE) and [ADDITIONAL-PERMISSIONS.md](ADDITIONAL-PERMISSIONS.md) files contain the governing terms.
