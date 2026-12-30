import type { FormEvent } from 'react'
import { eventTypes } from '../../data/organizers'
import { inputDate } from '../../lib/dates'
import { baseButton, buttonStyle } from '../../lib/styles'
import type { IconName, SearchQuery } from '../../types'
import { Icon } from '../ui/Icon'

type SearchField = {
  key: keyof SearchQuery
  icon: IconName
  label: string
  placeholder: string
}

const searchFields: SearchField[] = [
  { key: 'type', icon: 'spark', label: 'What are you planning?', placeholder: 'Event type' },
  { key: 'city', icon: 'pin', label: 'Where?', placeholder: 'City or destination' },
  { key: 'date', icon: 'calendar', label: 'Event date', placeholder: 'Select date' },
  { key: 'guests', icon: 'users', label: 'Guest count', placeholder: 'Add guests' },
]

type SearchBarProps = {
  query: SearchQuery
  onChange: (query: SearchQuery) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function SearchBar({ query, onChange, onSubmit }: SearchBarProps) {
  return <form onSubmit={onSubmit} aria-label="Find event professionals" className="rounded-xl border border-line bg-white p-4 shadow-[0_13px_35px_#24291d12] sm:px-6 sm:py-5">
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.1fr_1fr_.82fr_auto] lg:items-stretch lg:gap-0">
      {searchFields.map(({ key, icon, label, placeholder }, i) => <label key={key} className={`flex min-w-0 items-center gap-3 rounded-md border border-line px-3 lg:rounded-none lg:border-y-0 lg:border-l-0 ${i < 3 ? 'lg:border-r lg:mr-3' : 'lg:border-r-0 lg:mr-3'} ${i === 0 ? 'lg:pl-0' : ''}`}>
        <Icon name={icon} size={20} className="text-[#8a6d36]" /><span className="block min-w-0 grow py-2"><span className="block text-sm font-bold text-forest">{label}</span>
          {key === 'type'
            ? <select className="block min-h-7 w-full bg-transparent text-sm text-muted" value={query.type} onChange={(e) => onChange({ ...query, type: e.target.value })}><option value="">{placeholder}</option>{eventTypes.map((type) => <option key={type}>{type}</option>)}</select>
            : <input className="block min-h-7 w-full min-w-0 bg-transparent text-sm text-muted placeholder:text-muted" type={key === 'date' ? 'date' : key === 'guests' ? 'number' : 'text'} placeholder={placeholder} min={key === 'date' ? inputDate() : key === 'guests' ? 1 : undefined} value={query[key]} onChange={(e) => onChange({ ...query, [key]: e.target.value })} />}
        </span>
      </label>)}
      <button className={`${baseButton} ${buttonStyle.primary} sm:col-span-2 lg:col-span-1 lg:px-4 xl:px-6`}><Icon name="search" size={17} />Find Professionals</button>
    </div>
    <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line pt-2"><span className="mr-1 text-xs font-bold tracking-[.11em] text-muted uppercase">Popular:</span>{eventTypes.map((type) => <button type="button" key={type} aria-pressed={query.type === type} className={`min-h-11 rounded-full px-2 text-sm font-medium sm:px-3 ${query.type === type ? 'bg-forest text-white' : 'text-forest hover:bg-[#f3f0e7]'}`} onClick={() => onChange({ ...query, type: query.type === type ? '' : type })}>{type}</button>)}</div>
  </form>
}
