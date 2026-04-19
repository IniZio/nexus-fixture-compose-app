# nexus-fixture-compose-app

Nexus XCUITest fixture — TanStack Start fullstack app with Postgres database, orchestrated via docker-compose.

## Ports

| Service | Port | Purpose |
|---------|------|---------|
| app | 3000 | TanStack Start SSR/API server |
| db | 5432 | Postgres database |

## Usage

```bash
docker compose up
```

App: http://localhost:3000  
Health: http://localhost:3000/api/health
