import type { Entry, Go } from '../../types'
import { box, eyebrow, h2, primary, secondary } from '../../styles'
import { Icon } from '../ui/Icon'
import { EnterpriseFilters } from './EnterpriseFilters'
import { EnterpriseEmptyState, EnterpriseRecords } from './EnterpriseRecords'

type EnterpriseListHeaderProps = {
  count: number
  title: string
  isPeople: boolean
  singular?: string
  id: string
  onCreate: () => void
  go: Go
}

function EnterpriseListHeader({ count, title, isPeople, singular, id, onCreate, go }: EnterpriseListHeaderProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 p-4 sm:p-5">
      <div><p className={eyebrow}>Design preview · {count} sample records</p><h2 className={`${h2} mt-1`}>{title}</h2></div>
      {isPeople && <button className={primary} onClick={onCreate}>Create {singular} <Icon name="arrow" size={17}/></button>}
      {id === 'security' && <button className={secondary} onClick={() => go('audit')}>Open audit logs <Icon name="arrow" size={17}/></button>}
    </div>
  )
}

type EnterpriseRecordsPanelProps = {
  id: string
  rows: Entry[]
  shown: Entry[]
  title: string
  singular?: string
  isPeople: boolean
  search: string
  status: string
  group: string
  go: Go
  onSearchChange: (value: string) => void
  onStatusChange: (value: string) => void
  onGroupChange: (value: string) => void
  onClear: () => void
  onCreate: () => void
  onSelect: (item: Entry) => void
}

export function EnterpriseRecordsPanel({ id, rows, shown, title, singular, isPeople, search, status, group, go, onSearchChange, onStatusChange, onGroupChange, onClear, onCreate, onSelect }: EnterpriseRecordsPanelProps) {
  return (
    <section className={`${box} overflow-hidden`}>
      <EnterpriseListHeader count={rows.length} title={title} isPeople={isPeople} singular={singular} id={id} onCreate={onCreate} go={go}/>
      <EnterpriseFilters id={id} rows={rows} search={search} status={status} group={group} onSearchChange={onSearchChange} onStatusChange={onStatusChange} onGroupChange={onGroupChange} onClear={onClear}/>
      {shown.length > 0
        ? <EnterpriseRecords rows={shown} isPeople={isPeople} id={id} onSelect={onSelect}/>
        : <EnterpriseEmptyState/>}
      <p className="border-t border-line p-4 text-muted" aria-live="polite">{shown.length} of {rows.length} sample records</p>
    </section>
  )
}
