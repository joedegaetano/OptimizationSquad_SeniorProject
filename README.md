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

### 2) Start backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend health endpoint: `http://localhost:4000/api/health`

Rate limiting is enabled for `/api/*` routes and can be configured with `RATE_LIMIT_WINDOW_MS` and `RATE_LIMIT_MAX_REQUESTS` in `backend/.env`.

### 4) Setup Auth0 (account management)

```bash
npm install @auth0/auth0-react@2.x
```

### 3) Start frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on Vite default port (`http://localhost:5173`) and displays backend/database status.
