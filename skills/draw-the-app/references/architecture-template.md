# How <app name> fits together

Updated: YYYY-MM-DD

## Level 1: outside view

```mermaid
flowchart LR
  customer([Customer]) -->|"browses and orders"| app[<App name>]
  admin([Admin]) -->|"manages products"| app
  app -->|"takes payments through"| pay[(Payment service)]
  app -->|"sends email through"| mail[(Email service)]
```

## Level 2: inside view

```mermaid
flowchart LR
  customer([Customer])
  subgraph app[<App name>]
    web["Web app\n<framework>"]
    admin["Admin page\n<framework>"]
    api["API\n<framework>"]
    db[("Database\n<type>")]
    files[("File storage")]
  end
  customer --> web
  staff([Staff]) --> admin
  web -->|"calls (HTTPS, JSON)"| api
  admin -->|"calls (HTTPS, JSON)"| api
  api -->|"reads and writes (SQL)"| db
  api -->|"stores images"| files
  api -->|"charges cards"| pay[(Payment service)]
```

## Key

| Shape | Means |
|---|---|
| Rounded box | A person |
| Rectangle | A part we run |
| Cylinder | Stored data, or an outside service |
| Arrow label | What is asked for, and how |

## Review list

- [ ] Every box has a name and, on level 2, its technology
- [ ] Every arrow has a label and one direction
- [ ] Nothing from a different zoom level slipped in
- [ ] Matches the code today; planned parts marked "planned"
- [ ] No secrets, keys or real customer names
- [ ] A newcomer can explain the app from level 1 alone
