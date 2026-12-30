# Planora CI/CD Guide

GitHub Actions runs Continuous Integration; Vercel runs Continuous Deployment. No VPS or dedicated server is required.

## 1. Current Configuration

- Package manager: **npm** (`package-lock.json`, npm workspaces). Do not switch package managers without migrating the lockfile.
- Node.js: `.nvmrc` pins `24`; root `package.json` declares `engines.node >= 22`.
- Framework: React 19 + Vite 8 + TypeScript 7.1.2 + Tailwind CSS 4.
- Deployable target: `apps/web-client` (preserved public website), built via root script `npm run build:client` to `apps/web-client/dist`.
- `vercel.json` at the repository root defines install/build/output for Vercel. Vercel **Root Directory must be `.`** (repository root) for these paths to resolve. No pre-existing Vercel configuration was overwritten; no environment variables or dashboard settings were changed.

## 2. GitHub Actions CI

Workflow: `.github/workflows/ci.yml`.

- Triggers: pushes to `main` and `develop`; pull requests targeting `main` and `develop`.
- Concurrency: outdated runs for the same ref are cancelled (`cancel-in-progress: true`).
- Permissions: `contents: read` only. No secrets or tokens are exposed in the workflow or logs.
- Steps on `ubuntu-latest`: checkout → setup Node from `.nvmrc` with npm cache → `npm ci` → `npm run verify` → Prisma schema validation (`apps/api`, local-only placeholder `DATABASE_URL`) → lint if configured → test if configured → `npm run typecheck` → `npm run build`.
- Every root workspace (`web-client`, `web-organizer`, `web-admin`, `web-super-admin`, `api`) is typechecked and built on every run, so changes to `packages/*` automatically trigger full validation.
- Lint and test steps are conditional on their npm scripts existing; a failed required step fails the workflow.
- Dependency audit is intentionally not a blocking CI step: Prisma 6 CLI currently reports high-severity transitive advisories (`effect`, `deepmerge-ts`, `@prisma/config`) whose fix requires a Prisma major upgrade. Re-enable `npm audit --audit-level=high` after that upgrade.

## 3. Connecting GitHub to Vercel

Manual steps (cannot be automated from the repository):

1. Import the GitHub repository (`yordanosdemissie2308/planora`) in the Vercel dashboard.
2. Set **Root Directory** to `.` (default). Do not set it to `apps/web-client` when using the root `vercel.json`.
3. Set **Production Branch** to `main`. Leave preview deployments enabled for all other branches and pull requests.
4. Keep Vercel Framework Preset as **Vite**; install/build/output values come from `vercel.json`.
5. Do not overwrite existing Vercel Environment Variables when reconnecting.

Deployment behavior:
- Push/merge to `main` → Production deployment.
- Pull requests targeting `main` → Preview deployment with a unique URL per PR.
- Pushes to `develop` and other branches → Preview deployment in a preview environment.

## 4. Preventing Broken Production Deployments

- Enable GitHub branch protection on `main`: require the `Validate workspace` status check from CI to pass before merging, and require up-to-date branches.
- Optionally enable Vercel Deployment Checks (requires the matching Vercel plan) to block production promotion until CI passes.
- Vercel only publishes a production deployment after the configured build succeeds; a failing `npm run build:client` prevents publication.

## 5. Environment Variables

- Secrets are never committed. `.env`, `.env.*`, `.vercel`, `*.pem`, and `*.key` are gitignored; `.env.example` contains placeholders only.
- Client-side build requires **no secrets**. `apps/web-client` uses no `import.meta.env` variables and no API credentials.
- Backend-only variables (`DATABASE_URL`, `SESSION_SECRET`, `FAYDA_PROVIDER`, `CORS_ORIGINS`, `PORT`, `ENABLE_DOCS`) belong exclusively to the API runtime environment, never to Vercel client builds or `VITE_*` variables. See `.env.example` and `docs/security/baseline.md`.
- If a public API endpoint is introduced later, configure `VITE_API_BASE_URL` in Vercel Environment Variables for Production/Preview separately; never place database credentials or tokens in `VITE_*` variables.
- GitHub Actions requires no secrets for the current workflow.

## 6. Troubleshooting

| Symptom | Check |
| --- | --- |
| `npm ci` fails | Lockfile out of sync with `package.json`; run `npm install` locally and commit `package-lock.json`. |
| `npm run typecheck` or `npm run build` fails | Reproduce locally with `npm ci && npm run typecheck && npm run build`; fix TypeScript/Vite errors in the affected workspace or shared package. |
| Prisma validation fails | Ensure `apps/api/prisma/schema.prisma` is valid; CI supplies a local placeholder `DATABASE_URL` solely for schema parsing (no database connection). |
| Vercel 404 or blank page | Verify Root Directory is `.` and `outputDirectory` in `vercel.json` is `apps/web-client/dist`. |
| Vercel build fails, local build passes | Compare Node version (`.nvmrc` = 24) and confirm Vercel uses `npm ci` at the root with workspaces intact. |
| Production deployed from wrong branch | Confirm Vercel Production Branch is `main`. |
| CI passes but Vercel fails on shared package change | Confirm `vercel.json` build command runs from the repository root so workspace packages resolve. |

## 7. Verifying a Successful Deployment

1. Confirm the GitHub Actions run for the commit is green (all steps in `Validate workspace`).
2. In Vercel → Deployments, confirm the deployment for that commit is **Ready** and assigned to Production (`main`) or Preview (PR/branch).
3. Open the deployment URL and verify the Planora landing page loads, navigation, search, organizer/service/event sections, FAQ, and preview modal work without console errors.
4. Confirm the built asset hashes match a successful local `npm run build:client` output.
5. Do not claim production deployment succeeded until the Vercel deployment status is visibly **Ready** on the `main` deployment.
