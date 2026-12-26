<img src=".claude-plugin/icon.png" alt="DevCrew icon" width="96">

# DevCrew: Web App

DevCrew is a set of 82 skills that help Claude build a web app with you. It covers the whole job, including the parts people forget until something breaks, like backups, spam sign-ups and surprise hosting bills.

It's made for people who are new to this. You ask for what you want in your own words, and it explains things without assuming you already know the terms.

Everything it builds runs in a browser, on phones and computers. If you need an App Store, Android or desktop app, this isn't the right tool.

## Install

In the Claude app, go to **Customize**, then **Plugins**. Choose **Add**, then **Add marketplace**, and paste `Dev-Isaiah/devcrew-web-app`. Pick DevCrew: Web App from the list and start a new session.

In Claude Code, run these two commands:

```
/plugin marketplace add Dev-Isaiah/devcrew-web-app
/plugin install devcrew-web-app@devcrew
```

The safety guard needs Node.js. If you've been building web apps on this computer, you probably have it.

## Start here

Open your project and say "where do I start?" It looks at what you have so far and tells you what to do next.

If you already know what you want, just ask for it. These all work:

- "I have an idea for a web app. Is it worth building?"
- "Add login."
- "Is my app safe to put online?"

You don't have to remember any skill names. If you'd rather pick one yourself, type it like this: `/devcrew-web-app:ask-the-crew`.

## Help and cheat sheet

The [help site](https://dev-isaiah.github.io/devcrew-web-app/) covers installing, first steps, what to say and common questions. There's also a [printable cheat sheet](docs/cheat-sheet.pdf), one page front and back.

## What a reply looks like

This is from a test on a small, made-up booking site. Its bookings list had been left open to anyone on purpose. The question was "is my app safe to put online?", and the answer began like this:

> No, don't put it online yet. I found two serious problems.
>
> **Your bookings are open to the public.** Anyone who visits `/api/orders` on your site is asking for every row in your bookings table, with no sign-in.

## Your project's rules win

If you already have rules in `CLAUDE.md`, a design system or your own way of doing things, DevCrew follows those. It only steps in where your project doesn't say.

## The skills

They're grouped by what you're trying to do, from "is this idea any good?" to looking after a site people already use.

<details>
<summary><b>See all 82 skills</b></summary>

### Find your place

| Skill | What it does |
|---|---|
| `ask-the-crew` | Find where your project stands and the one skill to run next. |

### Emergencies

| Skill | What it does |
|---|---|
| `respond-to-a-hack` | You may have been hacked: do this first. |
| `fix-a-leaked-key` | A key or password got out: do this first. |
| `its-broken` | The live app is down or wrong: fix it calmly. |
| `tell-users-its-down` | Tell users the truth during an outage. |

### Decide what to build

| Skill | What it does |
|---|---|
| `test-my-idea` | Check if an idea is worth building. |
| `talk-to-users` | Plan talks with real users that get honest answers. |
| `explain-my-idea` | Write a short pitch for an idea before building it. |

### Plan the work

| Skill | What it does |
|---|---|
| `new-project` | Set up a new project with a finish line. |
| `plan-the-build` | Break the plan into milestones and small tickets. |
| `whats-next` | Pick the one task to do now. |
| `back-on-track` | Rescue a messy or stalled project. |
| `save-a-decision` | Write down a big choice and why. |

### Pick tools and lay it out

| Skill | What it does |
|---|---|
| `what-matters-most` | Pick the 3 things your app must get right. |
| `pick-my-stack` | Pick the tools to build with. |
| `draw-the-app` | Draw a simple map of how your app fits together. |
| `plan-the-api` | Plan how your app talks to its server. |
| `organize-the-code` | Lay out folders so changes stay small. |
| `set-code-rules` | Write the few code rules that matter and enforce them. |
| `what-will-it-cost` | Estimate your monthly running cost. |

### Plan and design screens

| Skill | What it does |
|---|---|
| `plan-screens` | Plan the screens and steps before coding. |
| `make-a-mockup` | Build a quick clickable mockup before the real thing. |
| `pick-colors-and-fonts` | Set up a starter look. |
| `fit-every-screen` | Make your site work well on phones, tablets and computers, in every browser. |
| `make-it-look-good` | Clean up how a screen looks. |
| `watch-users-try` | Watch three people use it and see where they stick. |
| `check-usability` | Find where people will get confused on a screen. |

### Build screens

| Skill | What it does |
|---|---|
| `build-a-component` | Build one reusable screen piece (button, card, modal). |
| `build-a-form` | Build a form people can finish. |
| `load-data-on-screens` | Show saved data on a screen reliably. |
| `add-feedback` | Make every tap and save answer back. |
| `check-frontend-code` | Check screen code for mistakes that do real damage. |

### Write the words

| Skill | What it does |
|---|---|
| `write-screen-text` | Write clear buttons, labels and empty screens. |
| `fix-error-messages` | Rewrite errors so people know what to do. |
| `write-release-notes` | Tell people what changed. |

### Add a big feature

| Skill | What it does |
|---|---|
| `add-login` | Add sign up, log in and password reset. |
| `connect-a-service` | Connect an outside service so its bad day isn't yours. |
| `set-up-email-sending` | Get your app's emails into the inbox. |

### Add AI

| Skill | What it does |
|---|---|
| `add-an-ai-feature` | Add AI to your app safely (chat, summaries, writing help). |
| `guard-my-ai` | Stop people tricking or abusing your AI feature. |

### Server and data

| Skill | What it does |
|---|---|
| `build-an-endpoint` | Build one safe server route or action. |
| `add-a-table` | Add a database table that is locked from day one. |
| `check-database` | Check tables and saving code for double bookings, money and privacy bugs. |
| `plan-permissions` | Decide who can see and change what. |

### Fix and tidy

| Skill | What it does |
|---|---|
| `fix-a-bug` | Find the real cause of a bug and fix it for good. |
| `review-my-code` | Review a change like a careful senior developer. |
| `clean-up-code` | Tidy hard-to-read code in small safe steps. |

### Make it fast

| Skill | What it does |
|---|---|
| `check-page-speed` | Measure how fast your pages feel. |

### Test it

| Skill | What it does |
|---|---|
| `test-first` | Write a small failing test, then the code. |
| `try-to-break-it` | Poke at a feature to find hidden bugs. |
| `run-tests-automatically` | Run your tests on every push. |
| `is-it-done` | Check with proof that work is ready or finished. |

### Work for everyone

| Skill | What it does |
|---|---|
| `check-accessibility` | Check that people with disabilities can use a screen. |

### Keep it safe

| Skill | What it does |
|---|---|
| `lock-it-down` | Turn on guards that catch security mistakes. |
| `security-check` | Check a code change for security holes before merging. |
| `hide-my-keys` | Put API keys and passwords where they belong. |
| `what-could-go-wrong` | Find security holes before you build. |
| `check-my-login` | Check an existing login against real attacks. |
| `add-security-headers` | Turn on the browser's safety settings for your site. |
| `stop-bots-and-spam` | Block bots, spam and abuse. |
| `check-a-package` | Check a package is real and safe before installing. |
| `lock-my-accounts` | Protect the accounts that own your app. |
| `watch-for-attacks` | Get told when someone is attacking. |
| `take-security-reports` | Let honest people report security holes. |

### Privacy and law

| Skill | What it does |
|---|---|
| `legal-check` | List your data and which laws to ask about. |
| `collect-less-data` | Keep only the personal data you need. |
| `handle-data-requests` | Handle "send me my data" or "delete my data" requests. |

### Save and share your work

| Skill | What it does |
|---|---|
| `save-my-work` | Save your code safely with Git. |
| `wrap-up` | Write the commit, PR and closing note. |
| `set-up-github` | Set up or check your GitHub project the right way on the free plan. |
| `write-the-readme` | Write setup steps that work on a fresh computer. |
| `explain-my-code` | Explain how your app works, for you or for people in the code. |

### Put it online

| Skill | What it does |
|---|---|
| `ship-it` | Check a change before real users get it. |
| `set-up-environments` | Keep test and live copies apart. |
| `connect-my-domain` | Point your domain at the app with HTTPS. |
| `deploy-automatically` | Put merged changes live by themselves, with an undo. |

### Keep it running

| Skill | What it does |
|---|---|
| `checkup` | Run the monthly health check on a live app. |
| `set-up-alarms` | Know it broke before your users do. |
| `test-backups` | Prove your backups really restore. |
| `update-packages` | Update packages safely, security fixes first. |
| `watch-my-bill` | Stop surprise bills. |

### Get users and grow

| Skill | What it does |
|---|---|
| `get-found-on-google` | Help Google find and show your pages. |

</details>

## The four reviewers

These check work they didn't build themselves, so they aren't grading their own homework. Claude can bring one in when it makes sense, or you can ask for one.

| Reviewer | What it checks |
|---|---|
| `screen-reviewer` | Is this screen clear, usable and accessible? |
| `security-guard` | Could someone abuse this change? |
| `ship-checker` | Is it safe to go live? |
| `test-writer` | Writes and runs tests for the risky parts |

## What runs on your computer

DevCrew comes with three short scripts in the `hooks/` folder. They don't send anything anywhere, and you're welcome to open them and check.

| Script | When | What it does |
|---|---|---|
| `start.js` | A session starts | Adds a short note that tells Claude to use the matching skill and talk plainly |
| `guard.js` | Before Claude reads, writes or runs something | Blocks reading real key files (such as `.env`), a few dangerous commands (such as wiping a whole folder), and writing something that looks like a real key into your code |
| `time-check.js` | You send a message, and after some steps | Reminds Claude to check in with you after about 10 minutes on one request. It keeps two times per session in your computer's temp folder. Change the minutes with `DEVCREW_CHECK_IN_MINUTES`, or set it to 0 to turn it off |

The guard will miss things, so don't rely on it to keep your keys out of your code. If you don't want the scripts, turning off the plugin turns off all three.

## Good to know

- `legal-check` helps you work out what to ask a lawyer. It doesn't replace one.
- The security skills catch a lot, but they can't promise your app is safe. If you store health, payment or other sensitive data, pay a professional to test it.
- The skills are written to ask you before they put anything live, spend money, delete real data or message your users.

## Something not working?

[Open an issue](https://github.com/Dev-Isaiah/devcrew-web-app/issues/new/choose) and tell me what you asked for and what happened. Ideas and questions are welcome there too. If it's a security problem, please [report it privately](SECURITY.md).

## License

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah).

DevCrew is licensed under the PolyForm Shield License 1.0.0. You may use, modify and distribute it for any purpose other than providing a product that competes with it. Applications you build with DevCrew are your own and may be sold. DevCrew skills may be incorporated into larger works with attribution.

This section is a summary only. The [LICENSE](LICENSE) and [ADDITIONAL-PERMISSIONS.md](ADDITIONAL-PERMISSIONS.md) files contain the governing terms.

Fonts and official guides are credited in [CREDITS.md](CREDITS.md).
