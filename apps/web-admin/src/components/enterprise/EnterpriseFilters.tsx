import type { Entry } from '../../types'
import { input, secondary } from '../../styles'

type EnterpriseFiltersProps = {
  id: string
  rows: Entry[]
  search: string
  status: string
  group: string
  onSearchChange: (value: string) => void
  onStatusChange: (value: string) => void
  onGroupChange: (value: string) => void
  onClear: () => void
}

export function EnterpriseFilters({ id, rows, search, status, group, onSearchChange, onStatusChange, onGroupChange, onClear }: EnterpriseFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2 border-y border-line bg-ivory p-4 sm:px-5">
      <label className="w-full sm:max-w-64">
        <span className="sr-only">Search sample records</span>
        <input className={input} value={search} onChange={event => onSearchChange(event.target.value)} placeholder="Search sample records…"/>
      </label>
      <label className="max-w-full">
        <span className="sr-only">Filter by status</span>
        <select className={input} value={status} onChange={event => onStatusChange(event.target.value)}><option value="">All statuses</option>{[...new Set(rows.map(item => item.status))].map(value => <option key={value}>{value}</option>)}</select>
      </label>
      <label className="max-w-full">
        <span className="sr-only">Filter by {id === 'onboarding' || id === 'fayda' ? 'organizer type' : 'category'}</span>
        <select className={input} value={group} onChange={event => onGroupChange(event.target.value)}><option value="">All {id === 'onboarding' || id === 'fayda' ? 'organizer types' : 'categories'}</option>{[...new Set(rows.map(item => item.area))].map(value => <option key={value}>{value}</option>)}</select>
      </label>
      {(search || status || group) && <button className={secondary} onClick={onClear}>Clear filters</button>}
    </div>
  )
}
