import { useState } from 'react'
import { CreateAccountWizard } from '../../components/enterprise/CreateAccountWizard'
import { EnterpriseDetailDialog } from '../../components/enterprise/EnterpriseDetailDialog'
import { EnterpriseNotices } from '../../components/enterprise/EnterpriseNotices'
import { EnterpriseRecordsPanel } from '../../components/enterprise/EnterpriseRecordsPanel'
import { FaydaStatusCards } from '../../components/enterprise/FaydaStatusCards'
import { PaymentOfficeShortcuts } from '../../components/enterprise/PaymentOfficeShortcuts'
import { VerificationLifecycle } from '../../components/enterprise/VerificationLifecycle'
import { lists, people, titles } from '../../data/enterprise'
import type { PeopleKey } from '../../data/enterprise'
import type { Entry, Go } from '../../types'

type EnterpriseDirectoryPageProps = { id: string; filter: string; go: Go }

export function EnterpriseDirectoryPage({ id, filter, go }: EnterpriseDirectoryPageProps) {
  const [search, setSearch] = useState(filter.startsWith('record:') ? filter.slice(7) : '')
  const [status, setStatus] = useState(filter.startsWith('record:') ? '' : filter)
  const [group, setGroup] = useState('')
  const [detail, setDetail] = useState<Entry | null>(null)
  const [wizard, setWizard] = useState(false)
  const config = Object.prototype.hasOwnProperty.call(people, id) ? people[id as PeopleKey] : null
  const rows = lists[id] ?? []
  const shown = rows.filter(item => (!status || item.status === status) && (!group || item.area === group) && [item.id, item.name, item.area, item.owner, ...item.details.map(([, value]) => value)].join(' ').toLowerCase().includes(search.trim().toLowerCase()))

  return (
    <>
      <EnterpriseNotices id={id}/>
      {id === 'office' && <PaymentOfficeShortcuts go={go}/>}
      {id === 'fayda' && <FaydaStatusCards status={status} onStatusChange={setStatus}/>}
      <EnterpriseRecordsPanel
        id={id}
        rows={rows}
        shown={shown}
        title={config?.title ?? titles[id]}
        singular={config?.singular}
        isPeople={Boolean(config)}
        search={search}
        status={status}
        group={group}
        go={go}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onGroupChange={setGroup}
        onClear={() => { setSearch(''); setStatus(''); setGroup('') }}
        onCreate={() => setWizard(true)}
        onSelect={setDetail}
      />
      {(id === 'fayda' || id === 'onboarding') && <VerificationLifecycle/>}
      {wizard && config && <CreateAccountWizard kind={id as PeopleKey} close={() => setWizard(false)}/>}
      {detail && <EnterpriseDetailDialog detail={detail} isPeople={Boolean(config)} id={id} close={() => setDetail(null)} go={go}/>}
    </>
  )
}
