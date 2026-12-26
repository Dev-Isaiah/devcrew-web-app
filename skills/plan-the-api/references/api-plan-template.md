# API plan: <app or area>

Style: REST / server functions / GraphQL · For: internal / partner / public · Base path: `/v1` · Date: YYYY-MM-DD

## Calls

| Operation | Call | What it does (user words) | Who may call | Inputs (checked on server) | Returns | Errors | Safety | Events | Status |
|---|---|---|---|---|---|---|---|---|---|
| `listOrders` | `GET /orders` | See my orders | Signed-in user, own orders only | `limit` (max 50), `cursor` | list of order summaries, `nextCursor` | 401 | safe | none | supported |
| `placeOrder` | `POST /orders` | Place an order | Signed-in user | cart id, idempotency key | the new order | 400, 401, 409 | unsafe (key makes retry safe) | `OrderPlaced` | supported |
| | | | | | | | | | |

## Resources

| Resource | Key fields | Relationship |
|---|---|---|
| Order | id, status, totalCents | independent |
| Order item | product, quantity, priceCents | associative (order ↔ product) |

## Task walk-through

1.

## Parking lot

-

## Sample

Request:
```http
POST /v1/orders
Idempotency-Key: 6f1c...
{ "cartId": "c_123" }
```
Response `201`:
```json
{ "id": "o_456", "status": "paid", "totalCents": 2599 }
```
Error `409`:
```json
{ "error": { "code": "cart_already_ordered", "message": "This cart was already ordered." } }
```

## Change plan

- Oldest app version still allowed:
- Fields being retired (keep until):
- Deprecation notice period and where it's announced:

## Leak check

- [ ] No call returns a whole table row by default
- [ ] Row rules or server checks stop users seeing others' data
- [ ] No secret keys in front-end code
- [ ] No response returns secrets (reset tokens) or data the screen merely hides
- [ ] Tokens in the Authorization header, never in URLs
- [ ] Rate limits and page maximums on every call
