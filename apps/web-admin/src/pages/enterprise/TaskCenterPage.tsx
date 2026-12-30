import type { EnterprisePageProps } from '../../types'
import { EnterpriseDirectoryPage } from './EnterpriseDirectoryPage'

export function TaskCenterPage({ filter, go }: EnterprisePageProps) {
  return <EnterpriseDirectoryPage id="tasks" filter={filter} go={go}/>
}
