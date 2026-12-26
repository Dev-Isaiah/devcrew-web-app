# Pick a skill by goal

Find the group, then the line. Pick **one**. If two look right, use the "Easy to mix up" table.

## Easy to mix up

| They want | Run | Not |
|---|---|---|
| A site that works on phones | `fit-every-screen` | `make-it-look-good` (that's the styling) |
| A phone, App Store or desktop app | No skill: DevCrew builds web apps. Say so, then offer `fit-every-screen` (a home screen icon) or `pick-my-stack` | |
| The app put online ("make it live") | `ship-it` | `deploy-automatically` (that makes every later change go live by itself) |
| AI that answers or writes | `add-an-ai-feature` | `guard-my-ai` (that protects AI you already have) |
| To build a login | `add-login` | `check-my-login` (that tests a login you already have) |
| Code checked before merging | `review-my-code` | `security-check` (only security. Risky change? Run both.) |
| A project put on GitHub, or its settings checked | `set-up-github` | `save-my-work` (that's the daily saving), `lock-it-down` (that's the security guards) |
| To know if work is finished | `is-it-done` | `ship-it` (is it safe to release?) |

## Big jobs, step by step

Tell them the path in one line. Start at the first step that isn't done. Come back between steps.

| They want | Path |
|---|---|
| A new app from nothing | `test-my-idea` → `new-project` → `pick-my-stack` → `plan-the-build` → `plan-screens` → `make-a-mockup` → `pick-colors-and-fonts` → "Start ticket 1" (one ticket per session) |
| An app where people have accounts | `add-login` → `plan-permissions` → `add-a-table` → `build-a-form` → `load-data-on-screens` → `security-check` |
| An AI helper in the app | `hide-my-keys` → `add-an-ai-feature` → `guard-my-ai` → `watch-my-bill` |
| Going live for the first time | `security-check` → `set-up-environments` → `test-backups` → `set-up-alarms` → `watch-my-bill` → `ship-it` |
| A messy app made solid | `back-on-track` → `save-my-work` → `hide-my-keys` → `check-database` → `test-first` → `clean-up-code` |

**Something no skill covers, such as taking payments, file uploads, search or live chat?** Help anyway. Start from the official docs of the tool the project uses, plan who can see what with `plan-permissions`, connect outside services with `connect-a-service`, and finish with `security-check`. For money, use the provider's own checkout page, and never handle card numbers yourself.

## Every skill, by goal

### Emergencies

- `respond-to-a-hack`: You may have been hacked: do this first. Say "I think I got hacked", "data leak", "someone got into my app".
- `fix-a-leaked-key`: A key or password got out: do this first. Say "I pushed my API key", "I leaked a key".
- `its-broken`: The live app is down or wrong: fix it calmly. Say "the site is down", "roll back now", "something broke in prod".
- `tell-users-its-down`: Tell users the truth during an outage. Say "status page", "outage message", "we're down, what do I post".

### Decide what to build

- `test-my-idea`: Check if an idea is worth building. Say "is this worth building", "will anyone use this".
- `talk-to-users`: Plan talks with real users that get honest answers. Say "talk to users", "user interviews".
- `explain-my-idea`: Write a short pitch for an idea before building it. Say "what are we building", "write a pitch", "PR/FAQ".

### Plan the work

- `new-project`: Set up a new project with a finish line. Say "start a new project", "kick this off", "we have no plan".
- `plan-the-build`: Break the plan into milestones and small tickets. Say "break this down", "make tickets", "plan the next sprint".
- `whats-next`: Pick the one task to do now. Say "what should I work on next", "what's next", "what should I do today".
- `back-on-track`: Rescue a messy or stalled project. Say "this is a mess", "we're stuck", "everything's behind".
- `save-a-decision`: Write down a big choice and why. Say "write this decision down", "why did we do it this way".

### Pick tools and lay it out

- `what-matters-most`: Pick the 3 things your app must get right. Say "what should I optimize for", "does it need to scale".
- `pick-my-stack`: Pick the tools to build with. Say "what should I build this with", "which framework", "Supabase or Firebase".
- `draw-the-app`: Draw a simple map of how your app fits together. Say "draw my app", "what talks to what", "show the architecture".
- `plan-the-api`: Plan how your app talks to its server. Say "what endpoints do I need", "design my API".
- `organize-the-code`: Lay out folders so changes stay small. Say "how should I structure my project", "where should this file go".
- `set-code-rules`: Write the few code rules that matter and enforce them. Say "make the code consistent", "coding standards".
- `what-will-it-cost`: Estimate your monthly running cost. Say "how much will this cost", "is the free tier enough".

### Plan and design screens

- `plan-screens`: Plan the screens and steps before coding. Say "what screens do I need", "sketch the flow".
- `make-a-mockup`: Build a quick clickable mockup before the real thing. Say "mock it up", "show me what it would look like".
- `pick-colors-and-fonts`: Set up a starter look. Say "pick colors", "what font should I use", "set up a theme".
- `fit-every-screen`: Make your site work well on phones, tablets and computers, in every browser. Say "it looks bad on my phone", "make it responsive", "it breaks in Safari".
- `make-it-look-good`: Clean up how a screen looks. Say "make this look better", "this looks off", "clean up the styling".
- `watch-users-try`: Watch three people use it and see where they stick. Say "can people actually use this", "usability test".
- `check-usability`: Find where people will get confused on a screen. Say "is this easy to use", "review the UX".

### Build screens

- `build-a-component`: Build one reusable screen piece (button, card, modal). Say "make a component", "reusable card", "make a modal".
- `build-a-form`: Build a form people can finish. Say "build a form", "checkout form", "settings page", "form errors".
- `load-data-on-screens`: Show saved data on a screen reliably. Say "show a list of", "load data", "show my list", "why is it loading forever".
- `add-feedback`: Make every tap and save answer back. Say "did it save?", "add a loading spinner", "it feels dead".
- `check-frontend-code`: Check screen code for mistakes that do real damage. Say "review my frontend", "is this component OK".

### Write the words

- `write-screen-text`: Write clear buttons, labels and empty screens. Say "what should this button say", "fix the wording".
- `fix-error-messages`: Rewrite errors so people know what to do. Say "the error message is confusing", "something went wrong".
- `write-release-notes`: Tell people what changed. Say "release notes", "changelog", "what's new".

### Add a big feature

- `add-login`: Add sign up, log in and password reset. Say "add login", "user accounts", "sign in with Google".
- `connect-a-service`: Connect an outside service so its bad day isn't yours. Say "connect to an API", "what if the API is down".
- `set-up-email-sending`: Get your app's emails into the inbox. Say "emails go to spam", "password reset email never arrived".

### Add AI

- `add-an-ai-feature`: Add AI to your app safely (chat, summaries, writing help). Say "add AI", "add a chatbot", "use Claude in my app".
- `guard-my-ai`: Stop people tricking or abusing your AI feature. Say "secure my AI", "can someone trick my chatbot".

### Server and data

- `build-an-endpoint`: Build one safe server route or action. Say "add an API", "make an endpoint", "save this to the database".
- `add-a-table`: Add a database table that is locked from day one. Say "add a table", "who can see these rows".
- `check-database`: Check tables and saving code for double bookings, money and privacy bugs. Say "can this double-book", "is this schema OK", "why is the total wrong".
- `plan-permissions`: Decide who can see and change what. Say "who can see what", "admin only", "roles", "make this private".

### Fix and tidy

- `fix-a-bug`: Find the real cause of a bug and fix it for good. Say "fix this bug", "it doesn't work", "why is this happening".
- `review-my-code`: Review a change like a careful senior developer. Say "review my code", "check what the AI wrote".
- `clean-up-code`: Tidy hard-to-read code in small safe steps. Say "clean this up", "refactor this", "make this readable".

### Make it fast

- `check-page-speed`: Measure how fast your pages feel. Say "why is this page slow", "is my site fast", "Lighthouse".

### Test it

- `test-first`: Write a small failing test, then the code. Say "write tests", "add a test for this".
- `try-to-break-it`: Poke at a feature to find hidden bugs. Say "try to break it", "find bugs", "QA this".
- `run-tests-automatically`: Run your tests on every push. Say "set up CI", "run tests automatically", "GitHub Actions", "I ran out of free minutes".
- `is-it-done`: Check with proof that work is ready or finished. Say "is this done", "can I close this", "ready to merge".

### Work for everyone

- `check-accessibility`: Check that people with disabilities can use a screen. Say "is this accessible", "WCAG", "ADA".

### Keep it safe

- `lock-it-down`: Turn on guards that catch security mistakes. Say "lock it down", "set up security", "stop me pushing keys".
- `security-check`: Check a code change for security holes before merging. Say "is this code safe", "security review".
- `hide-my-keys`: Put API keys and passwords where they belong. Say "where do I put my API key", "is it ok to put this key here".
- `what-could-go-wrong`: Find security holes before you build. Say "what could go wrong", "threat model", "how could this be attacked".
- `check-my-login`: Check an existing login against real attacks. Say "is my login secure", "check my auth".
- `add-security-headers`: Turn on the browser's safety settings for your site. Say "security headers", "CSP", "my site got a bad grade".
- `stop-bots-and-spam`: Block bots, spam and abuse. Say "bots are signing up", "stop spam", "rate limit".
- `check-a-package`: Check a package is real and safe before installing. Say "is this library safe", "should I use this package".
- `lock-my-accounts`: Protect the accounts that own your app. Say "secure my accounts", "2FA", "who has access".
- `watch-for-attacks`: Get told when someone is attacking. Say "would I know if I got hacked", "security monitoring".
- `take-security-reports`: Let honest people report security holes. Say "someone found a hole in my app", "security.txt".

### Privacy and law

- `legal-check`: List your data and which laws to ask about. Say "are we compliant", "can we store this", "terms and privacy".
- `collect-less-data`: Keep only the personal data you need. Say "what data do we store", "do we need this field", "privacy".
- `handle-data-requests`: Handle "send me my data" or "delete my data" requests. Say "delete my account feature", "GDPR request".

### Save and share your work

- `save-my-work`: Save your code safely with Git. Say "save my work", "commit this", "undo that", "I messed up git".
- `wrap-up`: Write the commit, PR and closing note. Say "wrap up", "write the PR", "commit message".
- `set-up-github`: Set up or check your GitHub project the right way on the free plan. Say "set up GitHub", "make a repo", "public or private", "is my repo set up right".
- `write-the-readme`: Write setup steps that work on a fresh computer. Say "write the readme", "how do I run this".
- `explain-my-code`: Explain how your app works, for you or for people in the code. Say "explain my code", "how does my app work".

### Put it online

- `ship-it`: Check a change before real users get it. Say "ship it", "deploy", "go live", "is it safe to release".
- `set-up-environments`: Keep test and live copies apart. Say "staging", "preview", "dev vs prod", "it works locally".
- `connect-my-domain`: Point your domain at the app with HTTPS. Say "connect my domain", "custom domain", "site says not secure".
- `deploy-automatically`: Put merged changes live by themselves, with an undo. Say "auto deploy", "deploy on merge", "CI/CD".

### Keep it running

- `checkup`: Run the monthly health check on a live app. Say "monthly checkup", "is the app healthy", "maintenance".
- `set-up-alarms`: Know it broke before your users do. Say "set up alerts", "how do we know if it's down".
- `test-backups`: Prove your backups really restore. Say "do our backups work", "how much data could we lose".
- `update-packages`: Update packages safely, security fixes first. Say "update packages", "npm audit", "upgrade Next.js".
- `watch-my-bill`: Stop surprise bills. Say "why is my bill so high", "spend limit", "budget alert".

### Get users and grow

- `get-found-on-google`: Help Google find and show your pages. Say "SEO", "why isn't my site on Google", "sitemap".
