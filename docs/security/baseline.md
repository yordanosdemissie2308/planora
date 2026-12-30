# Security Baseline

Status: architectural foundation and controls present where noted; compliance is not claimed.

## Implemented Foundation

- Environment schema validation (`apps/api/src/config/env.validation.ts`); production requires `DATABASE_URL` and `SESSION_SECRET` and forbids wildcard CORS.
- Helmet security headers, restrictive CORS allowlist, rate limiting, cookie parsing, global DTO whitelist validation, centralized error filtering (no stack traces in responses), correlation IDs.
- Server-side `PermissionsGuard` foundation with deny-by-default on protected routes.
- Prisma parameterized access model; no raw SQL concatenation.
- No secrets in frontend or mobile source; `.env.example` contains placeholders only; `.gitignore` excludes `.env*`.
- Global permission constants kept separate from frontend UI state.

## Required Before Production

- Argon2id password hashing, secure session lifecycle, CSRF protection, refresh token rotation, revocation.
- Structured audit logging for all privileged actions and verification events.
- Secure file upload validation (MIME allowlist, size limits, malware scanning, non-public storage).
- Payment provider signature verification, idempotency keys, and reconciliation.
- Fayda official eKYC integration with consent, minimization, and no raw biometric storage.
- Dependency remediation: Prisma 6 CLI currently reports high-severity transitive advisories (`effect`, `deepmerge-ts`, `@prisma/config`); upgrade to patched Prisma line in Stage 2 after schema/config verification.
- Automated security tests, secret scanning, penetration review, and staging verification.
