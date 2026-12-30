import type { Entry } from '../types'
import { when } from '../utils/format'

const entry = (id: string, name: string, area: string, status: string, owner: string, age: number, note: string, details: [string, string][] = []): Entry => ({ id, name, area, status, owner, age, details, note })

export const people = {
  staff: { singular: 'staff account', title: 'Staff directory', roles: ['Operations Associate', 'Verification Officer', 'Support Specialist', 'Content Moderator'], departments: ['Operations', 'Trust & Safety', 'Support', 'Content'], permissions: ['View assigned records', 'Create work items', 'Edit assigned records', 'Review verification cases', 'Access operational reports', 'View permitted audit events'] },
  admins: { singular: 'admin account', title: 'Administrator directory', roles: ['Platform Administrator', 'User Management Administrator', 'Organizer Management Administrator', 'Marketplace Administrator', 'Event Operations Administrator', 'Verification Administrator', 'Support Administrator', 'Content and Moderation Administrator'], departments: ['Platform Operations', 'Marketplace', 'Trust & Safety', 'Support'], permissions: ['Manage assigned users', 'Review organizer applications', 'Manage assigned events', 'Moderate marketplace listings', 'Review support cases', 'View permitted reports'] },
  office: { singular: 'Payment Office account', title: 'Payment Office personnel', roles: ['Payment Officer', 'Payment Operations Staff', 'Refund Processing Officer', 'Financial Reconciliation Staff', 'Finance Auditor', 'Payment Office Supervisor'], departments: ['Finance Operations', 'Reconciliation', 'Finance Audit'], permissions: ['View transactions', 'Investigate failed payments', 'Review refund requests', 'Reconcile transactions', 'Export permitted reports', 'View payment audit events', 'Escalate financial disputes'] },
}

export type PeopleKey = keyof typeof people

const person = (id: string, name: string, department: string, role: string, status: string, age: number, permissions: string, scope: string) =>
  entry(id, name, department, status, role, age, 'Role changes, suspension, session revocation, and access resets require backend authorization and an audit record. They are not available in this preview.', [
    ['Email', `${name.toLowerCase().split(' ').join('.')}@example.com`], ['Department', department], ['Role', role], ['Permission scope', scope], ['Assigned permissions', permissions], ['Last sign-in', status === 'Invited' ? 'Not signed in' : when(1)], ['MFA', status === 'Invited' ? 'Enrollment pending' : 'Required · sample enrollment'], ['Created by', 'Olivia Bennett · sample'], ['Created on', when(age)],
  ])

export const cases = [
  entry('FV-1048', 'Studio Aster', 'Individual organizer', 'Consent required', 'Unassigned', 0, 'Wait for consent before initiating any provider interaction. No consent, invitation, or verification has been sent from this prototype.', [['Organizer / account', 'ORG-048 / AC-1048'], ['Consent', 'Not recorded'], ['Attempts', '0'], ['Result source', 'No external result'], ['Safe reference', 'Not issued'], ['Next permitted step', 'Request consent through the approved workflow']]),
  entry('FV-1047', 'Linden Events', 'Event company representative', 'Manual review required', 'Trust & Safety', 1, 'A possible duplicate is a review flag, not a finding of fraud. Do not merge accounts or override external results from this screen.', [['Organizer / account', 'ORG-047 / AC-1047'], ['Consent', 'Illustrative status only'], ['Attempts', '0 real attempts'], ['Result source', 'Example exception, not a Fayda result'], ['Safe reference', 'Not issued'], ['Next permitted step', 'Authorized reviewer documents the discrepancy']]),
  entry('FV-1046', 'Julian Park', 'Individual organizer', 'Not started', 'Unassigned', 3, 'The identity check is separate from marketplace approval. No provider request has been initiated.', [['Organizer / account', 'ORG-046 / AC-1046'], ['Consent', 'Not recorded'], ['Attempts', '0'], ['Result source', 'No external result'], ['Safe reference', 'Not issued'], ['Next permitted step', 'Explain the verification purpose and request consent']]),
  entry('FV-1045', 'Nina Patel', 'Individual organizer', 'Integration unavailable', 'Trust & Safety', 7, 'An unavailable integration is not a failed or successful identity check. Keep the result unresolved until an approved response is obtained.', [['Organizer / account', 'ORG-045 / AC-1045'], ['Consent', 'Not recorded'], ['Attempts', '0 real attempts'], ['Result source', 'No external result'], ['Safe reference', 'Not issued'], ['Next permitted step', 'Keep unresolved until the approved integration is available']]),
]

const organize = (caseItem: Entry, category: string, application: string, portfolio: string) => {
  const refs = caseItem.details[0][1].split(' / ')
  return entry(refs[0], caseItem.name, caseItem.area, application, category, caseItem.age, 'An organizer registration would create or link a profile and verification case on the same account. No automatic registration or eligibility decision runs in this prototype.', [
    ['Account ID', refs[1]], ['Service category', category], ['Registration', when(caseItem.age)], ['Fayda identity', caseItem.status], ['Planora application', application], ['Portfolio', portfolio], ['Marketplace eligibility', 'Not evaluated in this preview'], ['Account status', 'Active · sample'], ['Trust review', caseItem.status === 'Manual review required' ? 'Human review requested' : 'No review flag in sample'], ['Last activity', when(caseItem.age)], ['Linked verification case', caseItem.id],
  ])
}

export const reconciliation = [
  entry('RC-018', 'Settlement amount mismatch', 'Settlement reconciliation', 'Requires review', 'Finance Reconciliation', 0, 'Compare the authorized ledger and settlement record. An independent reviewer must approve any adjustment.', [['Settlement reference', 'STL-018'], ['Recorded amount', 'ETB 18,500'], ['Settlement amount', 'ETB 18,000'], ['Variance', 'ETB 500'], ['Independent approval', 'Required for adjustment']]),
  entry('RC-017', 'Settlement reference missing', 'Daily reconciliation', 'Pending', 'Finance Reconciliation', 1, 'Keep the item open until a safe settlement reference is available.', [['Transaction reference', 'PL-1048'], ['Variance', 'Not calculated'], ['Independent approval', 'Not yet requested']]),
  entry('RC-016', 'Daily settlement matched', 'Daily reconciliation', 'Completed', 'Finance Auditor', 2, 'Illustrative reconciliation only. No gateway or financial ledger is connected.', [['Variance', 'ETB 0'], ['Decision', 'Example match']]),
]

export const tasks = [
  { record: entry('TS-012', 'Review possible organizer duplicate', 'Trust & Safety', 'Manual review required', 'Verification team', 1, 'Escalated because the illustrative case contains a duplicate indicator, not because identity fraud was established.', [['Priority', 'High'], ['Related record', 'FV-1047']]), target: 'fayda', filter: 'Manual review required' },
  { record: entry('TS-011', 'Investigate settlement variance', 'Finance', 'Requires review', 'Finance Reconciliation', 0, 'Review the ledger variance without initiating an adjustment.', [['Priority', 'High'], ['Related record', 'RC-018']]), target: 'reconcile', filter: 'Requires review' },
  { record: entry('TS-010', 'Review privileged access alert', 'Governance', 'Open', 'Platform Security', 1, 'Review the administrative event before drawing conclusions.', [['Priority', 'High'], ['Related record', 'SEC-091']]), target: 'security', filter: 'Open' },
  { record: entry('TS-009', 'Review refund requests', 'Finance', 'Pending', 'Payment Office', 1, 'Review the sample requests. Refund processing is not connected.', [['Priority', 'Normal'], ['Related record', 'RF-018']]), target: 'refunds', filter: 'Pending' },
  { record: entry('TS-008', 'Review company application', 'Marketplace', 'Pending', 'Marketplace Operations', 0, 'Check the business profile independently of any individual identity verification.', [['Priority', 'Normal'], ['Related record', 'Linden Events']]), target: 'approvals', filter: 'Pending' },
]

export const lists: Record<string, Entry[]> = {
  staff: [person('ST-021', 'Hana Bekele', 'Operations', 'Operations Associate', 'Active', 24, 'View assigned records; create work items', 'Assigned operations queue'), person('ST-022', 'Mekdes Alemu', 'Trust & Safety', 'Verification Officer', 'Invited', 3, 'View assigned records; review verification cases', 'Assigned verification cases'), person('ST-023', 'Dawit Tesfaye', 'Support', 'Support Specialist', 'Suspended', 45, 'No active access', 'Support queue')],
  admins: [person('AD-008', 'Selam Kebede', 'Marketplace', 'Marketplace Administrator', 'Active', 30, 'Moderate marketplace listings; view reports', 'Marketplace listings'), person('AD-009', 'Robel Tadesse', 'Trust & Safety', 'Verification Administrator', 'Invited', 2, 'Review verification records', 'Assigned verification operations')],
  office: [person('PO-011', 'Nardos Girma', 'Finance Operations', 'Payment Officer', 'Active', 25, 'View transactions; investigate failed payments', 'Assigned payment queue'), person('PO-012', 'Yonatan Assefa', 'Reconciliation', 'Financial Reconciliation Staff', 'Active', 18, 'View transactions; reconcile transactions', 'Settlement reconciliation'), person('PO-013', 'Sara Desta', 'Finance Audit', 'Finance Auditor', 'Invited', 2, 'View payment audit events', 'Read-only finance audits')],
  fayda: cases, onboarding: [organize(cases[0], 'Wedding planning', 'Pending', 'Submitted'), organize(cases[1], 'Event production', 'Pending', 'Missing information'), organize(cases[2], 'Corporate events', 'Pending', 'Draft'), organize(cases[3], 'Private events', 'Under review', 'Submitted')],
  reconcile: reconciliation,
  tasks: tasks.map(task => task.record),
  security: [
    entry('SEC-091', 'Privileged role change flagged', 'Access governance', 'Open', 'Platform Security', 1, 'Review the recorded reason and assigned scope. This sample alert does not establish misuse.', [['Actor / role', 'AD-008 · Marketplace Administrator'], ['Target', 'ST-021'], ['Outcome', 'Flagged for review'], ['Reason', 'Change is outside the routine review window'], ['Correlation ID', 'EX-COR-091']]),
    entry('SEC-090', 'Repeated sign-in failures', 'Account access', 'Requires review', 'Platform Security', 1, 'Review the example access event without exposing IP addresses or device identifiers.', [['Actor / role', 'Unresolved · sample'], ['Target', 'Administrative sign-in'], ['Outcome', 'Sign-in not completed'], ['Correlation ID', 'EX-COR-090']]),
    entry('SEC-089', 'Sensitive record access logged', 'Access governance', 'Logged', 'Platform Security', 2, 'Audit events are read-only in this preview.', [['Actor / role', 'AD-009 · Verification Administrator'], ['Target', 'Example verification case'], ['Outcome', 'Access event recorded · sample'], ['Correlation ID', 'EX-COR-089']]),
  ],
}

export function findEnterpriseRecords(query: string) {
  const term = query.trim().toLowerCase()
  return term ? Object.entries(lists).flatMap(([page, rows]) => rows.filter(item => `${item.id} ${item.name} ${item.area}`.toLowerCase().includes(term)).map(item => ({ page, id: item.id, name: item.name }))).slice(0, 8) : []
}

export const titles: Record<string, string> = { fayda: 'Verification queue', onboarding: 'Organizer register', reconcile: 'Reconciliation exceptions', tasks: 'Work queue', security: 'Security alerts' }

export const roles = ['Administrators', 'Operations staff', 'Payment officers', 'Finance auditors', 'Verification officers', 'Support personnel']

export const scopes = ['Users', 'Organizers', 'Events', 'Marketplace', 'Bookings', 'Payments', 'Refunds', 'Verification', 'Reports', 'Support', 'Audit logs', 'Security', 'System settings']

export const matrix = [
  [3, 3, 5, 5, 3, 0, 0, 1, 1, 1, 1, 0, 0], [1, 2, 2, 1, 1, 0, 0, 0, 1, 2, 0, 0, 0],
  [0, 0, 0, 0, 1, 3, 2, 0, 1, 0, 1, 0, 0], [0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0],
  [1, 1, 0, 0, 0, 0, 0, 4, 1, 0, 1, 0, 0], [1, 1, 0, 0, 1, 0, 0, 0, 0, 3, 0, 0, 0],
]

export const levels = ['No access', 'View only', 'Create', 'Edit', 'Approve', 'Module access']

export const lifecycle = [
  ['Registration', 'Link the organizer profile and a case to the existing account.'],
  ['Consent', 'Explain the purpose, record consent, and honor withdrawal.'],
  ['Provider response', 'Use an approved identity-provider redirect. No verification runs in this preview.'],
  ['Eligibility review', 'Review the organizer application separately from identity and business verification.'],
]

export const enterprisePages = ['staff', 'admins', 'office', 'roles', 'fayda', 'onboarding', 'reconcile', 'security', 'tasks', 'signin', 'states']
