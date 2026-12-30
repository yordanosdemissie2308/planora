# Planora

Your Vision. Our Planning. Your Moment.

Planora is a Smart Event Planning & Professional Organizer Marketplace organized as an npm workspaces monorepo with one shared NestJS backend.

## Structure

```text
apps/
  web-client/        Preserved public website and client application boundary
  web-organizer/     Independent organizer and company dashboard boundary
  web-admin/         Permission-based admin dashboard boundary
  web-super-admin/   Super Admin control center boundary
  mobile/            Expo / React Native architecture scaffold (separate install)
  api/               Shared NestJS modular monolith foundation
packages/
  shared-types/ shared-constants/ shared-utils/ shared-validation/
  api-client/ design-tokens/ web-ui/ config/
infrastructure/ docker/ deployment/ monitoring/
docs/ scripts/ .github/workflows/
```

## Commands

- `npm install` — install root workspace dependencies.
- `npm run dev` — run the preserved public website (`@planora/web-client`) on port 5173.
- `npm run dev:api` — run the shared NestJS API on port 4000 (`GET /api/v1/health`).
- `npm run build` — build all root workspaces.
- `npm run typecheck` — typecheck all root workspaces.
- `npm run test` — run workspace test suites when present.
- `node scripts/verify-workspace.mjs` — validate workspace configuration.
- `npm run db:validate -w @planora/api` — validate the Prisma schema (requires `DATABASE_URL` in environment).
- `cd apps/mobile && npm install` — separate Expo toolchain install (staged).

## CI/CD

GitHub Actions CI (`.github/workflows/ci.yml`) validates the npm workspace on pushes and PRs to `main` and `develop`. Vercel CD is configured via `vercel.json` (`main` → Production, other branches/PRs → Preview). Setup and troubleshooting: `docs/deployment/cicd.md`.

## Current Status

- Functional: existing public homepage preview (migrated verbatim), API health foundation, workspace builds.
- Architecture only: organizer/admin/super-admin dashboards, mobile screens, authentication, domain modules, payments, Fayda verification, and deployments. See `docs/architecture/architecture.md` and `docs/architecture/migration-plan.md`.
