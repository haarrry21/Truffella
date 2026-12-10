# Truffella Backend

Authentication API for signup, login, and profile access.

## Setup

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

Set `JWT_SECRET` in `.env` before starting the server.

## Endpoints

- `GET /api/health`
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me` with `Authorization: Bearer <token>`
