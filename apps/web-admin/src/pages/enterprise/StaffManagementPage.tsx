import type { EnterprisePageProps } from '../../types'
import { EnterpriseDirectoryPage } from './EnterpriseDirectoryPage'

export function StaffManagementPage({ filter, go }: EnterprisePageProps) {
  return <EnterpriseDirectoryPage id="staff" filter={filter} go={go}/>
}
