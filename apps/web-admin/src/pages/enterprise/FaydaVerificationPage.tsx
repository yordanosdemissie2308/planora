import type { EnterprisePageProps } from '../../types'
import { EnterpriseDirectoryPage } from './EnterpriseDirectoryPage'

export function FaydaVerificationPage({ filter, go }: EnterprisePageProps) {
  return <EnterpriseDirectoryPage id="fayda" filter={filter} go={go}/>
}
