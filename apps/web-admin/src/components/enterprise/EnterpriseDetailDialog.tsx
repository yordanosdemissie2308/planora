import { tasks } from '../../data/enterprise'
import { secondary } from '../../styles'
import type { Entry, Go } from '../../types'
import { when } from '../../utils/format'
import { DetailList } from '../ui/DetailList'
import { Dialog } from '../ui/Dialog'
import { Icon } from '../ui/Icon'
import { Status } from '../ui/Status'

type EnterpriseDetailDialogProps = {
  detail: Entry
  isPeople: boolean
  id: string
  close: () => void
  go: Go
}

export function EnterpriseDetailDialog({ detail, isPeople, id, close, go }: EnterpriseDetailDialogProps) {
  const linkedTask = tasks.find(task => task.record.id === detail.id)
  return (
    <Dialog title={detail.name} close={close}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><p className="font-semibold text-muted">{detail.id} · Sample record</p><Status value={detail.status}/></div>
      <DetailList data={[['Record date', when(detail.age)], ...(!isPeople ? [['Assigned / category', detail.owner] as [string, string]] : []), ...detail.details]}/>
      <p className="mt-3 rounded-lg bg-ivory p-3 text-muted">{detail.note}</p>
      {id === 'fayda' && <div className="mt-3"><h3 className="font-bold">Case history · preview</h3><p className="mt-1 text-muted">{when(detail.age)} — Sample case linked. No provider response, consent timestamp, or live audit events are available. Retention policy is not configured.</p>{detail.status === 'Manual review required' && <div className="mt-3 rounded-lg border border-line p-3"><h4 className="font-bold">Manual review requirements</h4><p className="mt-1 text-muted">An authorized reviewer must document the evidence, reason, and next step. Escalation cannot change an external result or substitute for identity proof.</p></div>}</div>}
      {id === 'onboarding' && <button className={`${secondary} mt-3`} onClick={() => go('fayda', detail.details.find(([label]) => label === 'Fayda identity')?.[1])}>Open linked verification queue <Icon name="arrow" size={16}/></button>}
      {linkedTask && <button className={`${secondary} mt-3`} onClick={() => go(linkedTask.target, linkedTask.filter)}>Open related queue <Icon name="arrow" size={16}/></button>}
    </Dialog>
  )
}
