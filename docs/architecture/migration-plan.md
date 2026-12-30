# Planora Architecture Migration Plan

## Phase 1 — Current Repository Assessment

Inspected `C:\Users\hp\Desktop\planora` on 2026-12-29.

| Item | Finding |
| --- | --- |
| Framework | React 19.3.1 + Vite 8.4.5 + TypeScript 7.1.2 |
| Styling | Tailwind CSS 4.3.5 via `@tailwindcss/vite`, custom `@theme` tokens in `src/styles/index.css` |
| Package manager | npm 11.19.1 (`package-lock.json`, no `pnpm` binary available) |
| Structure | Single application: root `index.html`, `src/main.tsx`, `src/app`, `src/components`, `src/data`, `src/features`, `src/lib`, `src/pages`, `src/styles`, `src/types`, `public/` |
| Routes | No URL router. `src/app/router.tsx` only exports `SectionId` and `scrollToSection` for in-page anchors. |
| Functionality | Public homepage preview: hero search, organizer/service/event discovery and filtering, testimonials carousel, FAQ, navbar/mobile menu/footer, `PreviewModal` with session-only planning draft, quote request and registration previews. |
| Data | Static fictional data in `src/data/*`. No persistence, no network calls, no authentication, no backend. |
| Integrations | Google Fonts `<link>` in CSS only. No API, payment, identity, or email integrations. |
| Tests / lint | None configured. |
| Git | Not a git repository. |

Verified baseline: `npm run build` succeeds (`tsc && vite build`, 64 modules).

## Phase 2 — Target Architecture & Migration Decisions

1. **Package manager:** Keep **npm workspaces**. `pnpm` is not installed and the existing dependency graph is npm/lockfile based. Introducing pnpm would require a lockfile migration and new tooling without benefit at this stage. `pnpm-workspace.yaml` is intentionally omitted.
2. **Preserve the public site:** Move the existing `src/`, `public/`, `index.html`, `tsconfig.json`, `vite.config.ts` unchanged into `apps/web-client`. No component, data file, style, or behavior is rewritten. Root scripts `dev`, `build`, `preview` continue to work.
3. **Workspace membership (controlled stage):** Root `workspaces` includes `apps/web-client`, the three additional web apps, `apps/api`, and `packages/*`. `apps/mobile` is intentionally excluded from root npm workspaces until its Expo toolchain is installed separately, to avoid pulling native mobile dependencies into the web/backend install.
4. **Backend:** One NestJS modular monolith (`apps/api`) serving all web apps and mobile. Modules are created progressively: only foundations (config, common guards/filters/interceptors, database/Prisma schema, health) exist initially.
5. **Shared packages:** Source-only TypeScript packages consumed by Vite apps; no circular dependencies. `web-ui` is web-only; mobile uses React Native compatible components.
6. **Auth / data / identity:** No fake backend, no fake Fayda verification, no plaintext credentials, no frontend-only authorization. Prisma schema is a forward-looking model definition; no migration is executed against any database, and no data is seeded.

## Migration Risks & Mitigations

| Risk | Mitigation |
| --- | --- |
| Breaking the existing landing page during the move | Move files verbatim, keep relative imports intact, verify with `npm run build -w @planora/web-client` and root `npm run build`. |
| npm workspace hoisting changes module resolution | Root `node_modules` retains existing deps; `npm install` links workspace packages; verify after install. |
| Heavy Expo/native dependency install destabilizing build | `apps/mobile` staged outside root workspaces with its own install step. |
| Empty placeholder sprawl | Only create directories/files with concrete configuration, contracts, or documented boundaries. |
| Pretending unimplemented features exist | Every scaffold clearly documents status; build/test checks are reported honestly. |

## Implementation Stages

- **Stage 1 (this pass):** Workspace conversion, client migration, shared packages, buildable web app boundaries, NestJS API foundation, Expo architecture configuration, infrastructure/CI/security documentation.
- **Stage 2:** Implement auth + RBAC/permissions, Prisma migration workflow, organizer onboarding + Fayda provider abstraction, core domain modules.
- **Stage 3:** Build out client/organizer/admin/super-admin features and mobile screens against the real API.
- **Stage 4:** Hardening, automated tests, secrets management, staging/production deployment verification, app store build verification.
