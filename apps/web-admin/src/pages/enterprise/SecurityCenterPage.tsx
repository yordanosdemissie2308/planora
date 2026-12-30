import type { EnterprisePageProps } from '../../types'
import { EnterpriseDirectoryPage } from './EnterpriseDirectoryPage'

export function SecurityCenterPage({ filter, go }: EnterprisePageProps) {
  return <EnterpriseDirectoryPage id="security" filter={filter} go={go}/>
}
