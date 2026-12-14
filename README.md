# Passerelle — Mentor directory API

Backend for **Passerelle**, a platform where mentors apply to join a public directory, sorted by domain. An admin reviews each application and validates or rejects it; only validated mentors are shown publicly.

## Stack

- **NestJS 11** (TypeScript)
- **Supabase** (Postgres) through the service-role client, schema in [`supabase/schema.sql`](supabase/schema.sql)
- **Passport JWT** for admin authentication
- **class-validator / class-transformer** with a global `ValidationPipe` (whitelisting, unknown fields rejected)
- Jest + Supertest for tests, ESLint + Prettier

## Modules

```
src/
  auth/      admin login, JWT strategy and guard
  mentors/   mentor applications, public directory, admin review
  domains/   list of expertise domains
  supabase/  Supabase client provider
  common/    shared helpers
```

## Endpoints

All routes are prefixed with `/api`.

| Method | Route | Access | Purpose |
|---|---|---|---|
| `POST` | `/mentors` | public | Submit a mentor application |
| `GET` | `/mentors` | public | List validated mentors (with filters) |
| `GET` | `/domains` | public | List domains |
| `GET` | `/mentors/admin` | admin (JWT) | List all applications |
| `GET` | `/mentors/admin/:id` | admin (JWT) | Application details |
| `PATCH` | `/mentors/:id/validate` | admin (JWT) | Approve an application |
| `PATCH` | `/mentors/:id/reject` | admin (JWT) | Reject an application |
| `DELETE` | `/mentors/:id` | admin (JWT) | Delete a mentor |

## Run locally

```bash
npm install
cp .env.example .env     # Supabase URL + service-role key, JWT secret, CORS origins
# create the tables with supabase/schema.sql in the Supabase SQL editor
npm run start:dev        # http://localhost:3001/api
```

## Admin account

There is no default admin. Passwords are hashed with scrypt (Node's built-in `crypto`), never stored in plain text.

```bash
node scripts/hash-password.js "a-strong-password"
```

Then insert the admin in Supabase with the printed value:

```sql
insert into "admins" ("email", "password_hash") values ('you@example.com', '<printed value>');
```

## Tests

```bash
npm run test
npm run test:e2e
```

## Author

**Sid DEGUENON**, full stack developer — [GitHub](https://github.com/DgnSid) · [LinkedIn](https://linkedin.com/in/sid-deguenon368561313)
