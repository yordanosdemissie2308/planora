import { reconciliation } from '../../data/enterprise'
import { box } from '../../styles'
import type { Go } from '../../types'
import { Icon } from '../ui/Icon'

export function PaymentOfficeShortcuts({ go }: { go: Go }) {
  const items = [
    ['Transactions', 'Monitor pending, successful, and failed payments', 'payments'],
    ['Refund queue', 'Review requests', 'refunds'],
    ['Reconciliation', `${reconciliation.filter(item => item.status !== 'Completed').length} sample exceptions`, 'reconcile'],
    ['Financial reports', 'Review reporting periods', 'reports'],
  ]
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(([label, summary, target]) => (
        <button key={target} className={`${box} flex items-center justify-between gap-2 p-4 text-left hover:bg-ivory`} onClick={() => go(target)}>
          <span><strong className="block text-forest">{label}</strong><span className="text-muted">{summary}</span></span><Icon name="arrow" size={17}/>
        </button>
      ))}
    </div>
  )
}
