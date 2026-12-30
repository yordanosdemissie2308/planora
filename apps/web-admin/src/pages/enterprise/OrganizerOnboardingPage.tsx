import type { EnterprisePageProps } from '../../types'
import { EnterpriseDirectoryPage } from './EnterpriseDirectoryPage'

export function OrganizerOnboardingPage({ filter, go }: EnterprisePageProps) {
  return <EnterpriseDirectoryPage id="onboarding" filter={filter} go={go}/>
}
