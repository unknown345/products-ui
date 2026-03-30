# products-ui

React frontend for the Products Application. This repo is paired with the sibling Spring Boot backend repo `products-api`.

## Prerequisites

- Node.js 22+
- npm 10+
- Java 17 for the sibling `products-api` backend
- PostgreSQL 15+ or Docker Desktop for the sibling `products-api` backend
- `products-api` running locally on port `8080` or another URL exposed through `VITE_API_BASE_URL`

## Database setup

The database is owned by the sibling backend repo `products-api`.

See the sibling backend README for:

- Flyway migration details
- SQL used to create the `products` table
- Docker Compose setup for Postgres
- Local Postgres commands and environment variables

## Start backend

Start the sibling backend repo first:

```bash
cd ../products-api
./gradlew bootRun
```

## Start frontend

```bash
npm install
npm run dev
```

Optional environment override:

```bash
cp .env.example .env
```

## Verify

Open `http://localhost:5173`, create a product named `P1`, and confirm it appears in the list.

## Notes

- Stack follows the preferred React + Spring Boot + Postgres path across the paired `products-ui` and `products-api` repos.

