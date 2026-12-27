# Code map: <app name>

Shape: one app, split by feature. Date: YYYY-MM-DD

| Area | Kind (special/support/generic) | Key words and meaning | Public entry file |
|-|-|-|-|
| orders | special | order = paid; cart = not yet paid | `src/features/orders/index.ts` |

```
src/
  app/ or pages/ # thin routes
  features/orders/
    index.ts # small, only file others import
    components/ logic/ data/ orders.test.ts
  shared/ # ui/, lib/
```

Two sites in one repo: one folder per feature, shared UI kit kept separate.

Areas may use `shared/` and other areas' `index`, never their inner files or loops. `shared/` may use libraries, never an area. Routes and screens use an area's `index`, never the database directly.

## Move plan

| Step | Area | Moves | Tests? | Done |
|-|-|-|-|-|
| 1 | | | | [ ] |
