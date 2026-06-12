# PhD Research Portal (Scaffold)

This workspace contains a scaffold for a PhD Research Portal (backend + frontend).

Backend: Node.js, Express, Sequelize (Postgres)
Frontend: React (Vite), Tailwind CSS (CDN quick-start)

Quick setup:

1. Backend

```bash
cd backend
npm install
# set environment variables in .env
# Example .env (MySQL)
# DB_HOST=localhost
# DB_PORT=3306
# DB_USER=root
# DB_PASSWORD=yourpassword
# DB_NAME=phd_portal
# JWT_SECRET=change_this

# run migrations (creates tables in MySQL)
node ./scripts/run-migrations.js

# start dev server
npm run dev
```

2. Frontend

```bash
cd forntend
npm install
npm run dev
```

Files created: backend controllers, routes, models, middleware; forntend pages and components.

See API_DOCUMENTATION.md for endpoints.
