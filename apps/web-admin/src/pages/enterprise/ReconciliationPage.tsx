import type { EnterprisePageProps } from '../../types'
import { EnterpriseDirectoryPage } from './EnterpriseDirectoryPage'

export function ReconciliationPage({ filter, go }: EnterprisePageProps) {
  return <EnterpriseDirectoryPage id="reconcile" filter={filter} go={go}/>
}
