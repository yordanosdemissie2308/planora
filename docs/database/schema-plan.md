# Database Architecture

Status: `apps/api/prisma/schema.prisma` is a validated PostgreSQL/Prisma 6 schema definition. No migration, seed, or database reset has been executed.

## Design Principles

- Parameterized access through Prisma; no raw string-concatenated SQL.
- Identity, roles, permissions, and organization membership are first-class relations.
- Organizer onboarding and identity verification cases are separate records.
- Financial records distinguish payments, transactions, refunds, commissions, and invoices.
- Audit logs capture actor, action, target, metadata, and timestamp.
- Sensitive identity artifacts are minimized: only provider reference and digest are modeled; raw biometrics are never stored.

## Safe Migration Policy

1. Configure `DATABASE_URL` for a non-production environment.
2. Run `npm run db:validate -w @planora/api`.
3. Generate migration SQL with `prisma migrate dev --create-only` and review it before applying.
4. Apply only to development/staging first; production migrations require explicit approval and backups.
5. Never seed, reset, or delete production data.

No `schema.prisma` changes were applied to any live database in this architecture pass.
