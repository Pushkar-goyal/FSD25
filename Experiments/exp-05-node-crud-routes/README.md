# Experiment 5 — HTTP Routes (`GET`, `POST`, `PUT`, `DELETE`) in Node.js

Implements REST-style CRUD routes using only the built-in `http` module (no framework).

## Run
```bash
npm start
```

## Endpoints
- `GET /items` — List all items
- `GET /items/:id` — Get one item
- `POST /items` — Create item (`{ "name": "Marker", "price": 40 }`)
- `PUT /items/:id` — Update item by ID
- `DELETE /items/:id` — Delete item by ID

## Sample `curl`
```bash
curl http://localhost:3001/items
curl -X POST http://localhost:3001/items -H "Content-Type: application/json" -d '{"name":"Scale","price":25}'
curl -X PUT http://localhost:3001/items/1 -H "Content-Type: application/json" -d '{"name":"Spiral Notebook","price":90}'
curl -X DELETE http://localhost:3001/items/2
```
