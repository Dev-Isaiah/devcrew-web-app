# How-it-works template

```markdown
<!-- Owner: <name or role> · Reviewed: <YYYY-MM-DD> -->
# How <app name> works

<Two sentences: what the app does for its users, in business words.>

## The main parts

| Part | What it does | Where it lives |
|---|---|---|
| Screens | <...> | `<folder>` |
| Server | <...> | `<folder>` |
| Database | <...> | `<folder or service>` |
| Background jobs | <...> | `<folder>` |
| Outside services | <payments, email, AI...> | `<folder>` |

Diagrams: [the app map](<link to draw-the-app output>).

## What happens when someone <does the main thing>

1. <Screen> in `<file>` calls <...>.
2. <Server handler> in `<file>` checks they're signed in and allowed.
3. ...
4. The user sees <...>.

## Read these first

1. `<file>`: <why>
2. ...

## Rules we follow on purpose

- <Rule>. Why: <reason>. Decision: <link, if any>.

## Where to make common changes

| To... | Go to | Skill |
|---|---|---|
| Add a screen | `<folder>` | `build-a-component` |
| Add a database column | `<folder>` | `add-a-table` |
| Add a setting | `.env.example` and `<config file>` | `write-the-readme` |

## Our words

| Word | Means |
|---|---|
| <workspace> | <...> |
```
