import type {
  ORGANIZER_APPROVAL_STATUSES,
  ORGANIZER_TYPES,
  ROLES,
  VERIFICATION_STATUSES,
} from '@planora/shared-constants'

export type Role = (typeof ROLES)[keyof typeof ROLES]
export type OrganizerType = (typeof ORGANIZER_TYPES)[keyof typeof ORGANIZER_TYPES]
export type VerificationStatus = (typeof VERIFICATION_STATUSES)[keyof typeof VERIFICATION_STATUSES]
export type OrganizerApprovalStatus = (typeof ORGANIZER_APPROVAL_STATUSES)[keyof typeof ORGANIZER_APPROVAL_STATUSES]

export type Identifier = string

export type Permission = string

export type RoleAssignment = {
  role: Role
  organizationId?: Identifier
  grantedAt: string
}

export type SessionUser = {
  id: Identifier
  email: string
  roles: Role[]
  permissions: Permission[]
  activeRole: Role
  organizerType?: OrganizerType
  organizationId?: Identifier
}

export type ApiErrorBody = {
  statusCode: number
  message: string | string[]
  error?: string
  correlationId?: string
}

export type ApiSuccess<T> = {
  data: T
}

export type Paginated<T> = {
  items: T[]
  page: number
  pageSize: number
  total: number
}

export type UserSummary = {
  id: Identifier
  email: string
  displayName: string
  roles: Role[]
  createdAt: string
}

export type OrganizerProfileSummary = {
  id: Identifier
  userId: Identifier
  organizerType: OrganizerType
  organizationId?: Identifier
  displayName: string
  approvalStatus: OrganizerApprovalStatus
  verificationStatus: VerificationStatus
}

export type VerificationCaseSummary = {
  id: Identifier
  userId: Identifier
  status: VerificationStatus
  provider: string
  consentGivenAt: string | null
  submittedAt: string | null
  decidedAt: string | null
}

export type EventSummary = {
  id: Identifier
  title: string
  type: string
  city: string
  startsAt: string
  ownerId: Identifier
  status: string
}

export type HealthStatus = {
  status: 'ok' | 'degraded' | 'down'
  service: string
  timestamp: string
}
