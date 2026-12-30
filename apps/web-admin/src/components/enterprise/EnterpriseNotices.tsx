import { Notice } from '../ui/Notice'

export function EnterpriseNotices({ id }: { id: string }) {
  return (
    <>
      {id === 'fayda' && <Notice title="Fayda integration unavailable · Privacy protected" text="No approved provider is connected. These cases are illustrative, not proof of identity. No FIN, FAN, credentials, raw responses, or biometrics are displayed or collected."/>}
      {id === 'office' && <Notice title="Separation of duties" text="Payment personnel can preview assigned work only. A different authorized reviewer must approve high-risk financial actions. No gateway or ledger is connected." icon="wallet"/>}
      {id === 'security' && <Notice title="Security events are read-only" text="This is a sample alert queue, not a live monitor. Production audit events must be protected from ordinary administrative edits."/>}
      {id === 'onboarding' && <Notice title="Registration-linked organizer records" text="Proposed flow: an organizer registration links an existing account, organizer profile, and verification case. Identity, business application, account status, and marketplace eligibility remain separate." icon="badge"/>}
    </>
  )
}
