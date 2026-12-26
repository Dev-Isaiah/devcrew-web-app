# Code map: <app name>

Shape: one app, split by feature · Date: YYYY-MM-DD

## Areas

| Area | Kind (special / support / generic) | Key words and meaning | Public entry file |
|---|---|---|---|
| orders | special | order = a paid purchase; cart = not yet paid | `src/features/orders/index.ts` |
| | | | |

## Folders (example for a TypeScript web app; keep the framework's own required folders)

```
src/
  app/ or pages/        # framework routes only: thin, call into features
  features/
    orders/
      index.ts          # the ONLY file other areas may import
      components/
      logic/
      data/
      orders.test.ts
    billing/
    accounts/
  shared/               # used by many areas; depends on no area
    ui/
    lib/
```

Two sites in one repo (say, the app and an admin page)? Same idea: one folder per feature, shared UI kit separate.

## Calling rules

| From | May use | Must not use |
|---|---|---|
| Any area | Another area's `index` file, `shared/` | Another area's inner files |
| shared/ | Libraries only | Any area |
| Routes or screens | Area `index` files | Database directly |

No loops between areas.

## Move plan (existing code)

| Step | Area | Moves | Tests in place? | Done |
|---|---|---|---|---|
| 1 | | | | [ ] |
