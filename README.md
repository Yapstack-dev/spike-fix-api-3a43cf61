# spike-fix-api

A small in-memory API for storing people (name and age). Data is lost on restart.

Run with `npm install && npm start`. Listens on `PORT` (default 3000).

## Endpoints

### GET /
Returns a JSON description of the service and its endpoints.

```
curl http://localhost:3000/
```

### GET /health
Returns `200 {"ok": true}`.

```
curl http://localhost:3000/health
```

### POST /people
Request body: `{"name": "string", "age": number}` (name non-empty, age a non-negative number).
Response: `201 {"id": 1, "name": "Ada", "age": 36}`. Invalid input returns `400 {"error": "..."}`.

```
curl -X POST http://localhost:3000/people -H 'Content-Type: application/json' -d '{"name":"Ada","age":36}'
```

### GET /people
Response: JSON object with the number of people and the list, e.g. `{"count":1,"people":[{"id":1,"name":"Ada","age":36}]}`.

```
curl http://localhost:3000/people
```
