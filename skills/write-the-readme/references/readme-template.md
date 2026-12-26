# README template

Copy, fill in, delete any section that would be empty. Keep it under two screens for a small app.

````markdown
# <App name>

<One or two sentences: what it does and who it's for.>

## What you need first

- <Runtime and version, e.g. Node.js 22 or newer>
- <Package manager, e.g. pnpm 9>
- <Accounts, e.g. a free Supabase project>

## Set it up

1. Get the code:
   ```bash
   git clone <repo url>
   cd <folder>
   ```
2. Install packages:
   ```bash
   <install command>
   ```
3. Copy the settings file and fill it in (see the comments inside):
   ```bash
   cp .env.example .env
   ```
4. Set up the database:
   ```bash
   <migrate command>
   <seed command, if any>
   ```
5. Start it:
   ```bash
   <dev command>
   ```
   Open <local URL>. You should see <what they should see>.

## Run the tests

```bash
<test command>
```

## Where things live

| Folder | What's in it |
|---|---|
| `<src/app>` | <screens> |
| `<src/server>` | <server code> |
| `docs/` | Decisions, how it works, more docs |

More detail: [How the code works](docs/how-it-works.md).

## Common problems

**<Exact error text or symptom>**
Do this: <fix>.

## More

- [Changelog](CHANGELOG.md)
- [How the code works](docs/how-it-works.md)
- [Decisions](docs/decisions/)

## License

<License name, or "Private, all rights reserved".>
````
