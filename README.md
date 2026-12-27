<img src=".claude-plugin/icon.png" alt="DevCrew icon" width="96">

# DevCrew: Web App

DevCrew is a free plugin that helps Claude build a web app with you. I made it for people who are new to this, so you ask for things in your own words and the answers come back in plain English.

There are 82 skills in it. Some help you build, and a lot of them cover what people forget until something breaks, like backups, spam sign-ups or a hosting bill nobody expected.

### [Read the docs](https://dev-isaiah.github.io/devcrew-web-app/)

<a href="https://dev-isaiah.github.io/devcrew-web-app/"><img src="docs/site-preview.png" alt="The DevCrew docs site, open on its first page" width="720"></a>

## Install it

In the Claude app:

1. Go to **Customize**, then **Plugins**.
2. Choose **Add**, then **Add marketplace**, and paste `Dev-Isaiah/devcrew-web-app`.
3. Pick DevCrew: Web App from the list and start a new session.

In Claude Code, run these two:

```
/plugin marketplace add Dev-Isaiah/devcrew-web-app
/plugin install devcrew-web-app@devcrew
```

If you get stuck, the [install page](https://dev-isaiah.github.io/devcrew-web-app/install.html) goes slower. It also shows you how to check that it's working, update it and take it off again.

## Say something to it

Open your project's folder and say "Where do I start?" Claude reads what's there and tells you the one thing to do next. If all you have is an idea, open an empty folder and tell it the idea.

When you already know what you need, just ask:

- "Add login."
- "Why did my site stop working?"
- "Is my app safe to put online?"

Here's how the answer to that last one started, on a made-up booking site with a hole left in it on purpose:

> No, don't put it online yet. I found two serious problems.
>
> **Your bookings are open to the public.** Anyone who visits `/api/orders` on your site is asking for every row in your bookings table, with no sign-in.

## Find your way around the docs

| If you want to | Go to |
|---|---|
| Get going, with an idea or a half-built project | [Your first steps](https://dev-isaiah.github.io/devcrew-web-app/first-steps.html) |
| See what you can say | [What to say](https://dev-isaiah.github.io/devcrew-web-app/what-to-say.html) |
| Work through something big, like a launch | [Big jobs](https://dev-isaiah.github.io/devcrew-web-app/big-jobs.html) |
| Look up a skill | [All 82 skills](https://dev-isaiah.github.io/devcrew-web-app/skills.html) |
| Know what it costs, or if you can sell your app | [Common questions](https://dev-isaiah.github.io/devcrew-web-app/questions.html) |

You can also print the [cheat sheet](docs/cheat-sheet.pdf). It's one page, front and back.

## Know this before you use it

Everything it makes runs in a browser, on phones and computers. For the App Store, Google Play or a desktop program you'll need something else.

If your project already has a `CLAUDE.md`, a design system or its own way of doing things, those win. The skills are also written to ask you before they put anything live, spend money, delete real data or message your users.

It'll catch a lot of security problems, but it can't promise your app is safe. If you keep health, payment or other sensitive data, pay a professional to test it. And `legal-check` helps you work out what to ask a lawyer, so you'll still need the lawyer.

## The four reviewers

The plugin also has four reviewers that look over work they didn't do themselves. Claude brings one in when it makes sense, or you can ask for one by name.

- `screen-reviewer` looks for screens that are confusing or hard for some people to use.
- `security-guard` looks for ways someone could abuse a change.
- `ship-checker` tells you if a change is ready to go live.
- `test-writer` writes tests for the risky parts and runs them.

## What it runs on your computer

There are three small scripts in the `hooks/` folder. None of them sends anything anywhere, and you can open them and see for yourself. They need Node.js, which you probably have if you've built a web app on this computer before.

- `start.js` gives Claude a short note at the start of a session, so it uses the right skill and talks plainly.
- `guard.js` stops Claude from opening files that hold your real keys (like `.env`), putting something that looks like a real key in your code, or running a few dangerous commands, such as wiping a whole folder. It will miss things, so still keep your keys out of your code.
- `time-check.js` reminds Claude to check in with you after about 10 minutes on one request. To do that, it saves two times per session in your computer's temp folder. You can change the minutes with `DEVCREW_CHECK_IN_MINUTES`, or set it to 0 to stop it.

Turning the plugin off turns off all three.

## Where your things go

Nothing comes to me, and there's no account to make. Claude does send things to services you use when the job needs it, like your code to GitHub or your app to your hosting company. The [privacy page](https://dev-isaiah.github.io/devcrew-web-app/privacy.html) lists what goes where.

You'll also see a `claude-directory/` folder in this repo. It has the same 82 skills written shorter, without the scripts, for Claude's plugin directory. The install steps above give you the full version, so you can ignore that folder.

## If something goes wrong

[Tell me what happened](https://github.com/Dev-Isaiah/devcrew-web-app/issues/new/choose), and what you typed right before it. Ideas and questions can go there too. If you've found a security problem, please [send it to me privately](SECURITY.md).

## License

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah).

DevCrew is licensed under the PolyForm Shield License 1.0.0. You may use, modify and distribute it for any purpose other than providing a product that competes with it. Applications you build with DevCrew are your own and may be sold. DevCrew skills may be incorporated into larger works with attribution.

This section is a summary only. The [LICENSE](LICENSE) and [ADDITIONAL-PERMISSIONS.md](ADDITIONAL-PERMISSIONS.md) files contain the governing terms.

Fonts and official guides are credited in [CREDITS.md](CREDITS.md).
