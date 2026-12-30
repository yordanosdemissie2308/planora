# Planora Platform Architecture

Brand: Planora — "Your Vision. Our Planning. Your Moment."
Palette: Forest Green `#123B32`, Pine Green `#0D2C25`, Champagne Gold `#C6A76A`, Ivory `#FAF8F3`.

## 1. Repository Model

npm workspaces modular monorepo. `pnpm` is not installed in the target environment and the existing dependency graph is npm-based, so npm workspaces are used and `pnpm-workspace.yaml` is intentionally omitted.

Root workspaces: `apps/web-client`, `apps/web-organizer`, `apps/web-admin`, `apps/web-super-admin`, `apps/api`, `packages/*`.
`apps/mobile` is staged outside root workspaces so Expo/native dependencies do not affect web and API installs; it is installed independently inside `apps/mobile`.

## 2. Application Boundaries

| Application | Port (dev) | Audience | Status |
| --- | --- | --- | --- |
| `apps/web-client` | 5173 | Public site and event clients | Existing public website preserved verbatim, migrated as workspace |
| `apps/web-organizer` | 5174 | Independent organizers and companies | Buildable architectural shell |
| `apps/web-admin` | 5175 | Permission-based operational admins | Buildable architectural shell |
| `apps/web-super-admin` | 5176 | Platform-wide super administration | Buildable architectural shell |
| `apps/mobile` | Expo | Clients and organizers (role-aware) | Expo configuration and architecture scaffold; not store-ready |
| `apps/api` | 4000 | Shared NestJS backend for all clients | Modular monolith foundation + health endpoint + Prisma schema |

## 3. Shared Packages

- `@planora/design-tokens`: brand colors, typography, spacing, CSS custom properties.
- `@planora/shared-constants`: brand constants, role identifiers, organizer types, verification statuses, permission keys, API prefix.
- `@planora/shared-types`: cross-application entity and API contracts (type-only).
- `@planora/shared-validation`: reusable Zod schemas. Backend validation remains authoritative.
- `@planora/shared-utils`: safe pure utilities.
- `@planora/api-client`: typed fetch client; cookie-first for web, secure-token provider for mobile; no secrets in client code.
- `@planora/web-ui`: reusable React web components only (React Native components stay in `apps/mobile`).
- `@planora/config`: shared TypeScript base configuration.

Dependency direction is strictly acyclic: `config`/`design-tokens` → `shared-constants`/`shared-utils` → `shared-types`/`shared-validation` → `api-client`/`web-ui` → apps.

## 4. Backend Boundary

`apps/api` is one NestJS modular monolith with REST under `/api/v1`, Swagger optional via `ENABLE_DOCS=true`, helmet security headers, restrictive CORS allowlist, rate limiting, correlation IDs, global DTO validation, and a centralized exception filter.

Foundation files exist now; domain modules (`auth`, `users`, `roles`, `permissions`, `organizer-onboarding`, `fayda-verification`, `events`, `bookings`, `payments`, etc.) are added progressively as real implementations, never as empty placeholder triples.

`PermissionsGuard` is registered globally and denies any protected action unless the authenticated principal carries the required permissions; no privileged action is guarded only in a frontend.

## 5. Unified Identity, Roles, Permissions

One identity system serves all applications and mobile. Roles are assigned and validated server-side via `users`, `roles`, `user_roles`, `permissions`, and `role_permissions`. A single user may hold multiple roles (e.g. `CLIENT` + `EVENT_ORGANIZER`, or `COMPANY_OWNER` + `COMPANY_MEMBER`), and may switch active permitted role without creating duplicate accounts.

Independent organizers and organizer companies share the same identity, with `organizer_profiles.organizer_type` distinguishing `INDEPENDENT` vs `COMPANY` and `company_memberships` governing company scope. Ownership of a company does not grant company admin rights to unrelated independent organizers.

See `docs/authentication/architecture.md` and `docs/authorization/matrix.md`.

## 6. Organizer Onboarding & Fayda Preparation

Registration as an organizer follows: user account → organizer profile → onboarding record → identity verification case → automatic inclusion in Super Admin organizer management → initial `DRAFT`/`NOT_STARTED` statuses → consent tracking → notifications → audit log entries.

Identity verification (Fayda) and platform approval are separate processes. `FAYDA_PROVIDER=NONE` by default; no fake successful verification, no raw biometrics, no untrusted credential collection. Provider abstraction is implemented in Stage 2 once official integration credentials and approval are obtained.

## 7. Status & Honesty Notes

Only the public client website and API health foundation are functional. Web dashboards, mobile screens, authentication, payments, identity verification, and domain modules are architectural boundaries and configurations, not implemented features. Mobile store readiness is unverified.
