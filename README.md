# Optimization Squad Senior Project

This scaffold now includes:

- **React frontend** in `/frontend`
- **Node.js backend** (Express) in `/backend`
- **PostgreSQL database** via `docker-compose.yml`

## Quick start

### 1) Start PostgreSQL

```bash
docker compose up -d
```

The database schema is mounted into PostgreSQL and is applied automatically when
the database volume is created for the first time. If you already had a
`postgres_data` volume before this schema mount was added, apply the schema once:

```bash
docker exec -i optimization_squad_postgres \
  psql -U postgres -d optimization_squad \
  < backend/sql/001_create_users.sql
```

### Configure the WebStorm database inspector

To resolve `Unable to resolve table` messages in `backend/src/server.js`,
open **Database** → **New** → **Data Source** → **PostgreSQL** in WebStorm and
use:

| Setting | Value |
|---|---|
| Host | `localhost` |
| Port | `5432` |
| User | `postgres` |
| Password | `postgres` |
| Database | `optimization_squad` |

After connecting, expand the data source, select the `public` schema, and click
**Synchronize** or **Refresh**. In the SQL file, set the dialect to
**PostgreSQL** if WebStorm does not detect it automatically. The tables
`USER_PROFILE`, `USER_PROGRESS`, and `USER_TASK_PROGRESS` should then resolve in
the backend SQL strings.

### 2) Pull compiler docker image

```bash
docker pull gcc:14
```

### 3) Start backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend health endpoint: `http://localhost:4000/api/health`

Rate limiting is enabled for `/api/*` routes and can be configured with `RATE_LIMIT_WINDOW_MS` and `RATE_LIMIT_MAX_REQUESTS` in `backend/.env`.


### 4) Start frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on Vite default port (`http://localhost:5173`) and displays backend/database status.
