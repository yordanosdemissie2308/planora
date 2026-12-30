import type { ComponentType } from 'react'
import { cases, lists, reconciliation } from '../../data/enterprise'
import { box, h2 } from '../../styles'
import type { Go } from '../../types'
import { Icon } from '../ui/Icon'

export function ExecutiveSignals({ go }: { go: Go; Icon?: ComponentType<{ name: string; size?: number }> }) {
  const cards = [
    { label: 'Active staff', value: lists.staff.filter(p => p.status === 'Active').length, id: 'staff', icon: 'users', hint: 'Staff directory' },
    { label: 'Active administrators', value: lists.admins.filter(p => p.status === 'Active').length, id: 'admins', icon: 'badge', hint: 'Administrator directory' },
    { label: 'Identity cases awaiting action', value: cases.length, id: 'fayda', icon: 'shield', hint: 'Fayda verification queue' },
    { label: 'Reconciliation exceptions', value: reconciliation.filter(p => p.status !== 'Completed').length, id: 'reconcile', icon: 'wallet', hint: 'Finance operations' },
  ]
  return (
    <section aria-labelledby="control-snapshot">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-1"><h2 className={h2} id="control-snapshot">Governance snapshot</h2><span className="inline-flex items-center gap-2 text-muted"><i className="size-2 rounded-full bg-gold"/> Sample workspace</span></div>
      <div className="grid gap-3 min-[360px]:grid-cols-2 xl:grid-cols-4">
        {cards.map(item => (
          <button className={`${box} group p-3.5 text-left hover:border-[#a9baac] sm:p-4`} key={item.id} onClick={() => go(item.id)}>
            <span className="flex items-start justify-between gap-2 text-muted"><span className="font-semibold">{item.label}</span><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#eaf0eb] text-forest"><Icon name={item.icon} size={17}/></span></span>
            <span className="block text-[29px] leading-tight font-bold tracking-tight text-forest">{item.value}</span><span className="mt-1 flex items-center justify-between gap-1 text-muted">{item.hint}<Icon name="arrow" size={15}/></span>
          </button>
        ))}
      </div>
    </section>
  )
}
