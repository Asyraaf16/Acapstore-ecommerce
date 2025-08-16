# Acapstore API (Human‑Readable)

Base URL (local): `http://localhost:5000/api`

Authentication: **None for basic browsing/cart as guest**. Add JWT/session later for accounts & admin.

---

## Health

**GET** `/health` → sanity check.
```json
{ "ok": true, "service": "acapstore-api" }
```

---

## Products

### List products
**GET** `/products?search=&category=&page=1&limit=12&sort=price:asc`
- Filters: `search` (name/description), `category`
- Pagination: `page`, `limit`
- Sorting: `sort` supports fields (e.g. `price:asc`, `createdAt:desc`)

**Response**
```json
{
  "data": [{ "_id": "64...", "name": "Keyboard", "price": 129.9, "images": [], "category": "Peripherals" }],
  "pagination": { "page": 1, "limit": 12, "total": 57, "pages": 5 }
}
```

### Get by id
**GET** `/products/{id}`
```json
{ "_id": "64...", "name": "Keyboard", "price": 129.9, "description": "..." }
```

> Admin endpoints (create/update/delete) can be added later.

---

## Cart (guest session friendly)

Two approaches are common:
1. **Client‑only cart** (local state / localStorage) → send items at checkout
2. **Server session cart** (Express session or signed cookie)

Below are **server endpoints** (works with sessions or token‑less cart id).

### Get cart
**GET** `/cart`
```json
{ "items": [], "subtotal": 0 }
```

### Add item
**POST** `/cart`
```json
{
  "productId": "64...",
  "qty": 2,
  "options": { "size": "M", "color": "Black" }
}
```
**Response**
```json
{ "items": [ { "itemId": "c_it_123", "productId": "64...", "qty": 2 } ], "subtotal": 259.8 }
```

### Update item qty/options
**PATCH** `/cart/items/{itemId}`
```json
{ "qty": 1 }
```

### Remove item
**DELETE** `/cart/items/{itemId}`

### Clear cart
**DELETE** `/cart`

---

## Orders

### Create order
**POST** `/orders`
```json
{
  "customer": { "name": "Acap", "email": "acap@example.com" },
  "shipping": { "address1": "1, Jalan Test", "city": "KL", "postcode": "50000", "country": "MY" },
  "items": [ { "productId": "64...", "qty": 2, "price": 129.9 } ],
  "payment": { "method": "cod" }
}
```
**Response**
```json
{ "id": "ord_abc123", "status": "created", "total": 259.8 }
```

### Get order by id
**GET** `/orders/{id}`

---

## Users (optional, later)
- **POST** `/auth/register`
- **POST** `/auth/login`
- **GET** `/users/me`

---

## Errors

Standard JSON error:
```json
{ "error": { "message": "Not found", "code": "NOT_FOUND" } }
```
HTTP codes:
- `200` OK
- `201` Created
- `400` Bad Request
- `401` Unauthorized
- `403` Forbidden
- `404` Not Found
- `409` Conflict
- `422` Unprocessable
- `500` Server Error
