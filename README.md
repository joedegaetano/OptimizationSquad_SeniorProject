# Optimization Squad Senior Project

This scaffold now includes:

- **React frontend** in `/frontend`
- **Node.js backend** (Express) in `/backend`
- **PostgreSQL database** via `docker-compose.yml`

## Quick start

### 1) Start PostgreSQL

```bash
cp .env.example .env
# Replace DB_PASSWORD in .env with a long random value.
docker compose up -d
```

Use the same database values in `backend/.env` before starting the backend.
PostgreSQL is bound to localhost only and is not published to other network
interfaces.

### Configure WebStorm database inspections

Create a PostgreSQL data source in WebStorm using host `localhost`, port
`5432`, database `optimization_squad`, and the credentials from `.env`.
Enable the `public` schema, then refresh/synchronize the data source. This
allows WebStorm to resolve `USER_PROFILE`, `USER_PROGRESS`, and
`USER_TASK_PROGRESS` in the backend SQL strings. Database credentials are
intentionally not committed in project-level IDE files.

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
cp .env.example .env
npm install
npm install @auth0/auth0-react@2.x
npm run dev
```

Frontend runs on Vite default port (`http://localhost:5173`) and displays backend/database status.
