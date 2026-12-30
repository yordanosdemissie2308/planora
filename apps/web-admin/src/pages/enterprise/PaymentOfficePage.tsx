import type { EnterprisePageProps } from '../../types'
import { EnterpriseDirectoryPage } from './EnterpriseDirectoryPage'

export function PaymentOfficePage({ filter, go }: EnterprisePageProps) {
  return <EnterpriseDirectoryPage id="office" filter={filter} go={go}/>
}
