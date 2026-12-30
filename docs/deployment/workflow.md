# Deployment Workflow (Target)

Status: Docker configuration and CI skeleton defined; no staging or production deployment has been performed.

## Local Development

1. Copy `.env.example` to `.env` and set real local values (never commit `.env`).
2. `npm install` at repository root.
3. `npm run dev` serves the preserved public client on port 5173.
4. `npm run dev:api` serves the NestJS API on port 4000 with `GET /api/v1/health`.
5. `docker compose -f infrastructure/docker/docker-compose.dev.yml up --build` starts PostgreSQL, API, and web-client.

## CI

`.github/workflows/ci.yml` installs dependencies, validates the Prisma schema, runs workspace typechecks, and builds all root workspaces on pushes and PRs to `main` and `develop`. Vercel handles CD via `vercel.json`. See `docs/deployment/cicd.md` for the full CI/CD setup, branch protection, environment variables, and troubleshooting.

## Release Gates

Before any production release: migrate with reviewed SQL and backups, verify health checks and monitoring, run security/dependency checks, verify HTTPS and CORS origins, complete mobile EAS build and store review requirements, and confirm no secrets are present in client bundles.
