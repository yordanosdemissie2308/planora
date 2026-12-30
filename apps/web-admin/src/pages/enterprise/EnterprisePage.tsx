import type { ComponentType } from 'react'
import type { EnterprisePageProps, Go } from '../../types'
import { AdminManagementPage } from './AdminManagementPage'
import { EnterpriseDirectoryPage } from './EnterpriseDirectoryPage'
import { FaydaVerificationPage } from './FaydaVerificationPage'
import { InterfaceStatesPage } from './InterfaceStatesPage'
import { OrganizerOnboardingPage } from './OrganizerOnboardingPage'
import { PaymentOfficePage } from './PaymentOfficePage'
import { ReconciliationPage } from './ReconciliationPage'
import { RolesPermissionsPage } from './RolesPermissionsPage'
import { SecurityCenterPage } from './SecurityCenterPage'
import { SignInPreviewPage } from './SignInPreviewPage'
import { StaffManagementPage } from './StaffManagementPage'
import { TaskCenterPage } from './TaskCenterPage'

const enterprisePageComponents: Record<string, ComponentType<EnterprisePageProps>> = {
  staff: StaffManagementPage,
  admins: AdminManagementPage,
  office: PaymentOfficePage,
  roles: RolesPermissionsPage,
  fayda: FaydaVerificationPage,
  onboarding: OrganizerOnboardingPage,
  reconcile: ReconciliationPage,
  security: SecurityCenterPage,
  tasks: TaskCenterPage,
  signin: SignInPreviewPage,
  states: InterfaceStatesPage,
}

export function EnterprisePage({ id, filter, go }: { id: string; filter: string; go: Go }) {
  const Page = enterprisePageComponents[id]
  if (!Page) return <EnterpriseDirectoryPage id={id} filter={filter} go={go}/>
  return <Page filter={filter} go={go}/>
}
