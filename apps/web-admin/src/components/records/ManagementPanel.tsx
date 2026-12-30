import { useState } from 'react'
import { records } from '../../data/dashboard'
import { card, titleClass } from '../../styles'
import type { Module, Row } from '../../types'
import { EmptyRecords } from './EmptyRecords'
import { ManagementFilters } from './ManagementFilters'
import { ManagementPagination } from './ManagementPagination'
import { ManagementRecords } from './ManagementRecords'

type ManagementPanelProps = { page: Module; initialStatus: string; open: (row: Row) => void }

export function ManagementPanel({ page, initialStatus, open }: ManagementPanelProps) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState(initialStatus)
  const [number, setNumber] = useState(1)
  const all = records[page.id] ?? []
  const options = Array.from(new Set(all.map(item => item.status)))
  const filtered = all.filter(item => (!status || item.status === status) && `${item.name} ${item.subtitle} ${item.category}`.toLowerCase().includes(search.trim().toLowerCase()))
  const pages = Math.max(1, Math.ceil(filtered.length / 5))
  const shown = filtered.slice((number - 1) * 5, number * 5)

  return (
    <section className={`${card} min-w-0 overflow-hidden`} aria-labelledby="records-heading">
      <div className="flex flex-wrap items-start justify-between gap-3 p-4 sm:p-5"><div><h2 className={titleClass} id="records-heading">{page.id === 'settings' ? 'Account & preferences' : `${page.label} records`}</h2><p className="mt-1 text-muted">Illustrative records only. No changes are made to a live platform.</p></div><span className="rounded-full bg-[#f4f1e9] px-2.5 py-1 text-xs font-semibold text-muted">Design preview</span></div>
      <ManagementFilters
        search={search}
        status={status}
        options={options}
        onSearchChange={value => { setSearch(value); setNumber(1) }}
        onStatusChange={value => { setStatus(value); setNumber(1) }}
        onClear={() => { setSearch(''); setStatus(''); setNumber(1) }}
      />
      {shown.length
        ? <ManagementRecords rows={shown} open={open}/>
        : <EmptyRecords/>}
      <ManagementPagination number={number} pages={pages} filteredLength={filtered.length} shownLength={shown.length} onPageChange={setNumber}/>
    </section>
  )
}
