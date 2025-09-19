# Project Management Web (Vercel + SQLite/Turso)

## Deploy

1. Create a Turso database (or libsql-compatible).
   - Install Turso CLI: https://docs.turso.tech
   - `turso auth signup`
   - `turso db create project-mgmt`
   - `turso db tokens create project-mgmt` (copy the token)
2. In Vercel project settings → Environment Variables:
   - `LIBSQL_DATABASE_URL` = `libsql://project-mgmt-<org>.turso.io`
   - `LIBSQL_AUTH_TOKEN` = `<token>`
3. Deploy the repo to Vercel. API routes live under `api/`.

## API

- GET `/api/projects`
- POST `/api/projects`
- PUT `/api/projects?id=123`
- DELETE `/api/projects?id=123`
- GET `/api/changes`
- POST `/api/changes`
- PUT `/api/changes?id=123`
- DELETE `/api/changes?id=123`

Tables are created automatically on first request.

## Local test

- `npm install`
- Set `LIBSQL_DATABASE_URL=file:local.db`
- `node -e "import('./api/_db.js').then(m=>m.ensureSchema())"`
- Use `vercel dev` or any local serverless emulator.
