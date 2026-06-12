# API Documentation (basic)

Base URL: `/api`

Auth
- `POST /api/auth/register` — body: `{ name, email, password, role }`
- `POST /api/auth/login` — body: `{ email, password }` returns `token`
- `POST /api/auth/forgot-password` — body: `{ email }`

Admissions
- `POST /api/admission` — create admission (protected)
- `GET /api/admission` — list admissions (protected)

Add other API routes under `/api` folder as implemented.
