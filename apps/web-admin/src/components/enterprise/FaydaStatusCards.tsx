import { cases } from '../../data/enterprise'
import { box } from '../../styles'

type FaydaStatusCardsProps = { status: string; onStatusChange: (value: string) => void }

export function FaydaStatusCards({ status, onStatusChange }: FaydaStatusCardsProps) {
  return (
    <div className="grid gap-2 min-[360px]:grid-cols-2 xl:grid-cols-4">
      {['Consent required', 'Manual review required', 'Not started', 'Integration unavailable'].map(value => (
        <button className={`${box} min-h-11 p-3 text-left font-semibold hover:bg-ivory ${status === value ? 'border-forest' : ''}`} aria-pressed={status === value} key={value} onClick={() => onStatusChange(status === value ? '' : value)}>
          <span className="block text-xl text-forest">{cases.filter(item => item.status === value).length}</span>{value}
        </button>
      ))}
    </div>
  )
}
