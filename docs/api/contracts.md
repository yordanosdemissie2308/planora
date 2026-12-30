# API Contracts (Target)

Base path: `/api/v1` (configurable via `API_PREFIX`). Swagger UI is opt-in with `ENABLE_DOCS=true`.

Implemented now:

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/v1/health` | Returns `{ status, service, timestamp }`; used by container health checks. |

Response headers include `X-Correlation-Id` on all responses. Errors follow `{ statusCode, message, correlationId }`.

Planned modules (created progressively with DTO validation, Swagger decorators, guard enforcement, and tests): `auth`, `users`, `roles`, `permissions`, `profiles`, `organizations`, `organizer-profiles`, `organizer-onboarding`, `organizer-verification`, `fayda-verification`, `companies`, `company-members`, `staff`, `admin-management`, `payment-office`, `events`, `event-planning`, `tasks`, `budgets`, `marketplace`, `service-providers`, `venues`, `quotations`, `contracts`, `bookings`, `invitations`, `registrations`, `ticketing`, `check-in`, `messaging`, `collaboration`, `payments`, `transactions`, `refunds`, `commissions`, `invoices`, `reviews`, `disputes`, `support`, `notifications`, `files`, `moderation`, `reports`, `audit-logs`, `security`, `admin`, `health`.

`@planora/shared-validation` provides reusable schemas, but authoritative validation and authorization always occur in `apps/api`.
