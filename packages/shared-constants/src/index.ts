export const BRAND = {
  name: 'Planora',
  tagline: 'Your Vision. Our Planning. Your Moment.',
} as const

export const API_PREFIX = '/api/v1' as const

export const ROLES = {
  CLIENT: 'CLIENT',
  EVENT_ORGANIZER: 'EVENT_ORGANIZER',
  COMPANY_OWNER: 'COMPANY_OWNER',
  COMPANY_MEMBER: 'COMPANY_MEMBER',
  STAFF: 'STAFF',
  ADMIN: 'ADMIN',
  PAYMENT_OFFICER: 'PAYMENT_OFFICER',
  FINANCE_AUDITOR: 'FINANCE_AUDITOR',
  SUPER_ADMIN: 'SUPER_ADMIN',
} as const

export const ORGANIZER_TYPES = {
  INDEPENDENT: 'INDEPENDENT',
  COMPANY: 'COMPANY',
} as const

export const VERIFICATION_STATUSES = {
  NOT_STARTED: 'NOT_STARTED',
  PENDING: 'PENDING',
  PROVIDER_REVIEW: 'PROVIDER_REVIEW',
  VERIFIED: 'VERIFIED',
  REJECTED: 'REJECTED',
  EXPIRED: 'EXPIRED',
} as const

export const ORGANIZER_APPROVAL_STATUSES = {
  DRAFT: 'DRAFT',
  SUBMITTED: 'SUBMITTED',
  UNDER_REVIEW: 'UNDER_REVIEW',
  APPROVED: 'APPROVED',
  SUSPENDED: 'SUSPENDED',
  REJECTED: 'REJECTED',
} as const

export const PERMISSIONS = {
  ORGANIZER_MANAGE_OWN_PROFILE: 'organizer:manage_own_profile',
  ORGANIZER_MANAGE_COMPANY_MEMBERS: 'organizer:manage_company_members',
  ADMIN_REVIEW_ORGANIZERS: 'admin:review_organizers',
  ADMIN_CREATE_ADMINS: 'admin:create_admins',
  ADMIN_MANAGE_PERMISSIONS: 'admin:manage_permissions',
  PAYMENT_PROCESS_REFUNDS: 'payment:process_refunds',
  SUPER_ADMIN_MANAGE_ROLES: 'super_admin:manage_roles',
  SUPER_ADMIN_CREATE_STAFF: 'super_admin:create_staff',
  SUPER_ADMIN_CREATE_PAYMENT_OFFICE: 'super_admin:create_payment_office',
  SUPER_ADMIN_VIEW_AUDIT_LOGS: 'super_admin:view_audit_logs',
} as const

export const ROLE_LABELS: Record<string, string> = {
  [ROLES.CLIENT]: 'Client',
  [ROLES.EVENT_ORGANIZER]: 'Event Organizer',
  [ROLES.COMPANY_OWNER]: 'Company Owner',
  [ROLES.COMPANY_MEMBER]: 'Company Member',
  [ROLES.STAFF]: 'Staff',
  [ROLES.ADMIN]: 'Admin',
  [ROLES.PAYMENT_OFFICER]: 'Payment Officer',
  [ROLES.FINANCE_AUDITOR]: 'Finance Auditor',
  [ROLES.SUPER_ADMIN]: 'Super Admin',
}
