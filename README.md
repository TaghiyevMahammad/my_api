## Welcome to Js Quest01
***
LIVE DEMO: https://my-api-bdqp.onrender.com

## Task
Build a simple Animals API service with authentication and data persistence. The challenge is to provide secure JWT-based login/register, implement full CRUD for animals, add pagination, and use Redis caching to keep GET endpoints fast while ensuring cache invalidation on writes. Optional: expose a GraphQL endpoint mirroring core resources.

## Description
This project is a Node.js/Express API that serves a large animals dataset from JSON files. It supports:
- JWT auth (login/register) using bearer tokens
- Animals CRUD with validation
- Public GET with pagination (max 20 per page)
- Redis cache for read endpoints and invalidation on create/update/delete
- Swagger UI at `/docs` and a Postman collection
- GraphQL endpoint at `/graphql` (schema + resolvers provided)

Key files:
- `src/server.js`: boots Express, GraphQL, and HTTP server
- `src/startup/app.js`: middleware, routers, and error handling
- `src/web/*.routes.js`: REST routes (`auth`, `animals`)
- `src/core/*`: storage (JSON), seeding, and Redis cache helpers
- `src/graphql/*`: schema and resolvers for GraphQL

## Installation
Prerequisites: Node.js 18+, Redis running locally or in the cloud.

1. Install dependencies:
```
npm install
```
2. Configure environment variables (create `.env` in project root):
```
PORT=3000
JWT_SECRET=change_me
REDIS_URL=redis://localhost:6379
```
3. Start the API in development:
```
npm run dev
```
4. Or start in production mode:
```
npm start
```

## Usage
After the server starts, the default admin is seeded: `admin` / `admin123`.

REST endpoints:
- `POST /api/auth/login` -> `{ token }`
- `POST /api/auth/register`
- `GET /api/animals?page=&limit=` (public, limit max 20)
- `GET /api/animals/:id` (public)
- `POST /api/animals` (auth)
- `PUT /api/animals/:id` (auth)
- `DELETE /api/animals/:id` (auth)

GraphQL:
- `POST /graphql` and GraphiQL UI at `/graphql`

Docs:
- Swagger UI at `/docs`
- Import `postman_collection.json` into Postman

Example (dev):
```
curl -s -X POST http://localhost:3000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"username":"admin","password":"admin123"}'
```

### The Core Team

<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
