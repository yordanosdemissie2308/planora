import type { EnterprisePageProps } from '../../types'
import { EnterpriseDirectoryPage } from './EnterpriseDirectoryPage'

export function AdminManagementPage({ filter, go }: EnterprisePageProps) {
  return <EnterpriseDirectoryPage id="admins" filter={filter} go={go}/>
}
