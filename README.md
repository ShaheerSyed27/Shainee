![ShiftSync wordmark](./public/next.svg)

# ShiftSync (WIP)

ShiftSync helps busy couples sync their rosters, surface overlapping free time, and plan meaningful moments together. This repository hosts the production Next.js 14 + TypeScript application, infrastructure-as-code, and supporting tooling.

> **Status:** project scaffolding in progress. Follow the roadmap below to track implementation milestones.

## Core stack

- **App Router** (Next.js 14) with React Server Components
- **TypeScript** (`strict` + additional safety flags)
- **Tailwind CSS** + shadcn/ui + Radix primitives
- **Supabase (Auth + Postgres)** with Prisma ORM
- **Zod** + `react-hook-form` for schema-driven validation
- **Vitest** + Testing Library (unit) & **Playwright** (e2e)
- **Workbox** service worker for offline-first PWA behaviours

## Getting started

1. Install Node.js 20 LTS (or newer) and npm.
2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Install dependencies:

```bash
npm install
```

4. Run the dev server:

```bash
npm run dev
```

Visit <http://localhost:3000> in your browser. The app auto reloads on changes.

## Available scripts

| Script                 | Description                                              |
| ---------------------- | -------------------------------------------------------- |
| `npm run dev`          | Start the Next.js dev server                             |
| `npm run build`        | Production build                                         |
| `npm run start`        | Run the production server                                |
| `npm run lint`         | ESLint with zero-warning budget                          |
| `npm run typecheck`    | `tsc --noEmit` for project-wide type safety              |
| `npm run format`       | Format files with Prettier                               |
| `npm run format:check` | Verify formatting without writing                        |
| `npm run test`         | Run the Vitest suite once                                |
| `npm run test:watch`   | Watch mode for Vitest                                    |
| `npm run test:e2e`     | Execute Playwright end-to-end tests                      |
| `npm run db:generate`  | Generate the Prisma client                               |
| `npm run db:push`      | Push Prisma schema changes to the database (development) |
| `npm run db:migrate`   | Apply migrations in production environments              |
| `npm run db:seed`      | Seed the database with demo data                         |
| `npm run db:studio`    | Open Prisma Studio for quick inspection                  |

## Project layout

```
src/
	app/            # Next.js App Router entry points
	components/     # Shared UI primitives (to be implemented)
	lib/
		auth, db, env, availability helpers
public/
	icons/          # PWA icon set (placeholders)
prisma/
	schema.prisma   # Source of truth for the Postgres models
	seed.ts         # Seeds demo users, household, shifts across DST
tests/
	unit/           # Vitest specs
	e2e/            # Playwright scenarios
```

Upcoming directories will include database schema (`prisma/`), service worker logic, and infrastructure definitions as features land.

## Quality gates

- TypeScript strict mode + additional compiler guards (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, ...)
- ESLint (`next/core-web-vitals`, Testing Library, Playwright, Vitest) + Prettier
- Husky + lint-staged to keep commits atomic and green
- Vitest coverage reporting via V8 engine
- Playwright HTML reports (retained on CI failures)

CI/CD, automated Lighthouse/PWA audits, and Supabase migrations will follow in subsequent milestones.

## Database & Supabase quickstart

1. [Create a Supabase project](https://supabase.com/dashboard/projects) and grab the project URL, anon key, service role key, and JWT secret.
2. Populate `.env.local` (or export env vars) using the template values in `.env.example` — the `DATABASE_URL` should point to the Supabase Postgres instance (append `?pgbouncer=true&connection_limit=1` when using pooled mode).
3. Push the Prisma schema and seed demo data:

```bash
npm run db:push
npm run db:seed
```

The seed script provisions two demo users (`alex@demo.shiftsync`, `jamie@demo.shiftsync`), a shared household, colour-coded memberships, and shifts that straddle the New Zealand DST fallback to exercise availability logic.

## Roadmap snapshot

1. ✅ Tooling foundation (linting, testing, formatting, marketing shell)
2. � Data model & persistence (Supabase + Prisma schema & seed)
3. 🔜 Auth, household onboarding, and shift CRUD flows
4. 🔜 Availability engine + mutual free-time insights
5. 🔜 Offline-first PWA enhancements (service worker, background sync)
6. 🔜 Notifications, import/export, observability, and deployment polish

Have ideas or feedback? Open an issue and let’s make ShiftSync even better.
