# How <app name> fits together

Updated: YYYY-MM-DD

## Level 1: outside view

```mermaid
flowchart LR
user([Customer]) -->|orders| app[App name]
staff([Admin]) -->|manages products| app
app -->|takes payments| pay[(Payments)]
```

## Level 2: inside view

```mermaid
flowchart LR
user([Customer]) -->|orders| web
staff([Admin]) -->|manages products| admin
subgraph app[App name]
web[Web app: framework] & admin[Admin page: framework] -->|"calls (HTTPS, JSON)"| api[API: framework]
api -->|"reads, writes (SQL)"| db[(Database: type)]
end
api -->|charges cards| pay[(Payments)]
```

## Key

- Rounded: person
- Rectangle: part we run
- Cylinder: data or outside service
- Arrow: request, and how
