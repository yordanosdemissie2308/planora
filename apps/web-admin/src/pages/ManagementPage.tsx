import { ManagementPanel } from '../components/records/ManagementPanel'
import { OrganizerBanner } from '../components/records/OrganizerBanner'
import { SettingsShortcuts } from '../components/records/SettingsShortcuts'
import type { Go, Module, Row } from '../types'

type ManagementPageProps = {
  page: Module
  initialStatus: string
  open: (row: Row) => void
  go: Go
}

export function ManagementPage({ page, initialStatus, open, go }: ManagementPageProps) {
  return (
    <>
      {page.id === 'organizers' && <OrganizerBanner go={go}/>}
      {page.id === 'settings' && <SettingsShortcuts go={go}/>}
      <ManagementPanel page={page} initialStatus={initialStatus} open={open}/>
    </>
  )
}
