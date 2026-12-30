import { useState } from 'react'
import { metrics, records } from '../../data/dashboard'
import { button, card, titleClass } from '../../styles'
import type { Go } from '../../types'
import { format } from '../../utils/format'
import { Icon } from '../ui/Icon'

export function PlatformMetrics({ go }: { go: Go }) {
  const [breakdown, setBreakdown] = useState(false)
  const count = (id: string, status: string) => (records[id] ?? []).filter(item => item.status === status).length
  const breakdowns = [
    { label: 'Accounts & bookings', items: [['Active user records', count('users', 'Active')], ['Suspended user records', count('users', 'Suspended')], ['Pending booking requests', count('bookings', 'Pending')], ['Confirmed booking records', count('bookings', 'Confirmed')], ['Cancelled booking records', count('bookings', 'Cancelled')]] },
    { label: 'Marketplace & events', items: [['Pending company reviews', count('companies', 'Pending')], ['Pending provider reviews', count('providers', 'Pending')], ['Upcoming event records', count('events', 'Upcoming')], ['Completed event records', count('events', 'Completed')], ['Cancelled event records', count('events', 'Cancelled')]] },
    { label: 'Payment operations', items: [['Completed payment records', count('payments', 'Completed')], ['Pending payment records', count('payments', 'Pending')], ['Failed payment records', count('payments', 'Failed')], ['Pending refund records', count('refunds', 'Pending')], ['Completed refund records', count('refunds', 'Completed')]] },
  ]

  return (
    <section aria-labelledby="metrics-heading">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 id="metrics-heading" className={titleClass}>Platform at a glance</h2><span className="inline-flex items-center gap-2 text-muted"><i className="size-2 rounded-full bg-gold"/> Sample data · snapshot</span></div>
      <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 xl:grid-cols-4">
        {metrics.map(item => (
          <button key={item.label} onClick={() => go(item.id, item.status)} className={`${card} min-w-0 p-3.5 text-left hover:border-[#b8c7ba] hover:bg-[#fdfefc] sm:p-4`}>
            <span className="flex items-center justify-between gap-1"><span className="font-semibold text-muted">{item.label}</span><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#eaf0eb] text-forest"><Icon name={item.icon} size={17}/></span></span>
            <span className="mt-1 block text-[27px] leading-tight font-bold tracking-[-.04em] text-ink">{format.format(item.value)}</span>
            <span className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-muted">{item.delta ? <><span className="flex items-center gap-0.5 font-bold text-[#28654e]"><Icon name="up" size={14}/>{item.delta}</span><span>vs. last month</span></> : <span className="inline-flex items-center gap-1.5"><i className="size-1.5 rounded-full bg-[#a58245]"/>{item.note}</span>}</span>
          </button>
        ))}
      </div>
      <div className="mt-3">
        <button className={button} aria-expanded={breakdown} aria-controls="operational-breakdown" onClick={() => setBreakdown(!breakdown)}>{breakdown ? 'Hide operational breakdown' : 'Show operational breakdown'} <Icon name="down" size={16}/></button>
        <div id="operational-breakdown" hidden={!breakdown} className="mt-3 [&:not([hidden])]:grid gap-3 xl:grid-cols-3">
          {breakdowns.map(group => <section key={group.label} className={`${card} p-4`}><h3 className="font-bold text-forest">{group.label}</h3><p className="mt-1 text-muted">Counts from the sample tables only</p><dl className="mt-2 divide-y divide-line">{group.items.map(([name, value]) => <div key={name} className="flex justify-between gap-2 py-2"><dt>{name}</dt><dd className="font-bold">{value}</dd></div>)}</dl></section>)}
        </div>
      </div>
    </section>
  )
}
