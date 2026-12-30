# Authorization Architecture (Target)

Status: architecture definition. Enforcement lives in `apps/api` (`PermissionsGuard`), not in web or mobile UI.

## Role Model

`CLIENT`, `EVENT_ORGANIZER`, `COMPANY_OWNER`, `COMPANY_MEMBER`, `STAFF`, `ADMIN`, `PAYMENT_OFFICER`, `FINANCE_AUDITOR`, `SUPER_ADMIN`.

A user can hold multiple roles. Role switching changes the active context among roles the backend confirms the user actually holds; the backend recomputes permissions for every request.

## Permission Boundaries

| Area | Rule |
| --- | --- |
| Independent organizer | Manages own profile, portfolio, quotes, bookings, events; no company member administration. |
| Company owner / member | Company-scoped access checked against `company_memberships` and explicit permissions. |
| Admin | Permission-based moderation and operational review only; no Super Admin, role matrix, secret, or unrestricted identity access. |
| Payment Officer | Payment/refund operations within assigned scope; no role creation. |
| Finance Auditor | Read-only financial oversight within assigned scope. |
| Super Admin | Staff/Admin/Payment Office invitation flows, role/permission matrix, platform oversight, audit logs. |

Privileged actions always require server-side permission and scope checks (resource ownership / organization membership), plus audit log entries. UI restrictions are convenience only.
