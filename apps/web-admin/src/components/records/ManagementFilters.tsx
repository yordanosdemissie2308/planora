import { button, field } from '../../styles'
import { Icon } from '../ui/Icon'

type ManagementFiltersProps = {
  search: string
  status: string
  options: string[]
  onSearchChange: (value: string) => void
  onStatusChange: (value: string) => void
  onClear: () => void
}

export function ManagementFilters({ search, status, options, onSearchChange, onStatusChange, onClear }: ManagementFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2 border-y border-line bg-[#fcfbf7] p-4 sm:px-5">
      <label className="relative w-full sm:max-w-72">
        <span className="sr-only">Search records</span>
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted"><Icon name="search" size={17}/></span>
        <input className={`${field} w-full pl-9`} placeholder="Search sample records…" value={search} onChange={event => onSearchChange(event.target.value)}/>
      </label>
      <select aria-label="Filter by status" className={field} value={status} onChange={event => onStatusChange(event.target.value)}>
        <option value="">All statuses</option>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
      {(status || search) && <button className={button} onClick={onClear}>Clear filters</button>}
    </div>
  )
}
