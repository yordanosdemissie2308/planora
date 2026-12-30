import { queues } from '../../data/dashboard'
import { button, card, titleClass } from '../../styles'
import type { Go } from '../../types'
import { Icon } from '../ui/Icon'

export function NeedsAttention({ go }: { go: Go }) {
  return (
    <section className={`${card} min-w-0 p-4 sm:p-5`} aria-labelledby="attention-heading">
      <div className="flex flex-wrap items-center justify-between gap-2"><h2 id="attention-heading" className={titleClass}>Needs attention</h2><span className="rounded-full bg-[#f6efdf] px-2.5 py-1 text-xs font-bold text-[#78571e]">{queues.reduce((sum, item) => sum + item.count, 0)} open</span></div>
      <p className="mt-1 text-muted">Sample items awaiting admin review.</p>
      <div className="mt-3 divide-y divide-line">
        {queues.map(item => (
          <button key={item.id} onClick={() => go(item.id)} className="group flex min-h-[67px] w-full items-center gap-3 rounded-sm py-2 text-left hover:bg-ivory">
            <span className={`grid size-10 shrink-0 place-items-center rounded-lg ${item.color}`}><Icon name={item.icon}/></span>
            <span className="min-w-0 flex-1"><span className="block font-bold">{item.title}</span><span className="mt-0.5 block text-muted">{item.detail}</span></span>
            <span className="font-bold text-forest">{item.count}</span><Icon name="right" size={15}/>
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2"><button className={`${button} flex-1`} onClick={() => go('tasks')}>Open task center <Icon name="arrow" size={16}/></button><button className={`${button} flex-1`} onClick={() => go('approvals')}>Verification queue</button></div>
    </section>
  )
}
