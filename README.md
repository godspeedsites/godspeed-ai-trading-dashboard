# godspeed-ai-trading-dashboard

AI-assisted trading dashboard: market data ingestion, signal tracking, trade
analytics, and AI-generated market/trade insights.

## Architecture

Monorepo with five services under `apps/` and shared infra under `infra/`:

| Service | Path | Stack | Purpose |
|---|---|---|---|
| `next-web` | `apps/next-web` | Next.js + TypeScript + Tailwind | User-facing dashboard UI |
| `graphql-gateway` | `apps/graphql-gateway` | GraphQL Yoga + TypeScript | BFF layer between `next-web` and backend services |
| `fastapi-core` | `apps/fastapi-core` | FastAPI + SQLAlchemy + Alembic | Core operational backend, Postgres access |
| `etl-worker` | `apps/etl-worker` | Python | Market data / news ingestion pipeline (Phase 1+) |
| `ai-service` | `apps/ai-service` | Python | LLM-driven market summaries & trade insights (Phase 3+) |

`infra/docker-compose.yml` brings up Postgres, Redis, and all five services
for local development.

## Getting started

1. Copy each service's `.env.example` to `.env` and adjust as needed:

   ```
   cp apps/next-web/.env.example apps/next-web/.env
   cp apps/graphql-gateway/.env.example apps/graphql-gateway/.env
   cp apps/fastapi-core/.env.example apps/fastapi-core/.env
   cp apps/etl-worker/.env.example apps/etl-worker/.env
   cp apps/ai-service/.env.example apps/ai-service/.env
   ```

2. Bring up the stack:

   ```
   docker compose -f infra/docker-compose.yml up --build
   ```

3. Visit `http://localhost:3000` — the dashboard's home page queries
   `graphql-gateway`'s `health` query, which confirms the gateway is up (and,
   once wired further, that `fastapi-core` can reach Postgres).

### Running services individually (without Docker)

```
# fastapi-core
cd apps/fastapi-core
python -m venv .venv && .venv/Scripts/activate  # .venv/bin/activate on macOS/Linux
pip install -e ".[dev]"
uvicorn fastapi_core.main:app --reload

# graphql-gateway
cd apps/graphql-gateway
npm install
npm run dev

# next-web
cd apps/next-web
npm install
npm run dev
```

## Environment variables

Each service owns its own `.env.example` — copy it to `.env` before running
that service. Summary of what each var controls:

### `apps/fastapi-core/.env`
| Var | Default | Purpose |
|---|---|---|
| `DATABASE_URL` | `postgresql+asyncpg://postgres:postgres@localhost:5432/godspeed` | Postgres connection string (SQLAlchemy async, asyncpg driver) |

### `apps/graphql-gateway/.env`
| Var | Default | Purpose |
|---|---|---|
| `PORT` | `4000` | Port the GraphQL Yoga server listens on |
| `FASTAPI_CORE_URL` | `http://localhost:8000` | Base URL for the core backend (used once the gateway proxies real queries) |

### `apps/next-web/.env`
| Var | Default | Purpose |
|---|---|---|
| `GRAPHQL_GATEWAY_URL` | `http://localhost:4000/graphql` | GraphQL endpoint the dashboard queries |

### `apps/etl-worker/.env`
| Var | Default | Purpose |
|---|---|---|
| `DATABASE_URL` | `postgresql+asyncpg://postgres:postgres@localhost:5432/godspeed` | Postgres connection string |
| `REDIS_URL` | `redis://localhost:6379` | Redis connection string (job queue / caching) |

### `apps/ai-service/.env`
| Var | Default | Purpose |
|---|---|---|
| `DATABASE_URL` | `postgresql+asyncpg://postgres:postgres@localhost:5432/godspeed` | Postgres connection string |

When running via `docker compose`, service-to-service URLs are overridden to
use compose network hostnames (e.g. `http://graphql-gateway:4000/graphql`)
directly in `infra/docker-compose.yml` — the `.env` files above are for
running services individually on your host.

## Project tracking

Work is tracked in Jira under the `GSS` project, organized into phases
(Phase 0 = foundation/scaffolding, Phase 1 = data ingestion, etc.) across
five epics: Frontend, GraphQL Gateway, Core Backend, ETL Worker, AI Service,
plus a Discord Signal Integration epic.
