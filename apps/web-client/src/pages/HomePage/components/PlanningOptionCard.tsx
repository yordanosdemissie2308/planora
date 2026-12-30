import { Button } from '../../../components/ui/Button'
import { Icon } from '../../../components/ui/Icon'
import type { PlanningChoice } from '../../../types'

type PlanningOptionCardProps = {
  choice: PlanningChoice
  index: number
  onStartPlanning: () => void
}

export function PlanningOptionCard({ choice, index, onStartPlanning }: PlanningOptionCardProps) {
  const inverse = index > 0
  return <article className={`relative flex flex-col overflow-hidden rounded-2xl border p-6 sm:p-9 ${inverse ? 'border-forest bg-forest text-white' : 'border-line bg-white text-forest'}`}>
    <span className={`absolute right-6 top-6 font-editorial text-4xl ${inverse ? 'text-[#d3bc89]' : 'text-[#8a6d36]'}`} aria-hidden="true">0{index + 1}</span>
    <span className={`grid size-12 place-items-center rounded-full ${inverse ? 'bg-[#31574b] text-[#f1d69e]' : 'bg-[#f2ecdf] text-[#775b2d]'}`}><Icon name={choice.icon} /></span>
    <h3 className="mt-5 font-editorial text-[clamp(1.65rem,3vw,2.35rem)] leading-tight tracking-[-.035em]">{choice.title}</h3>
    <p className={`mt-3 max-w-[445px] text-sm leading-6 ${inverse ? 'text-[#f1eee4]' : 'text-muted'}`}>{choice.copy}</p>
    <ul className="mt-5 mb-6 space-y-2.5 text-sm">{choice.features.map((feature) => <li key={feature} className="flex items-center gap-2.5"><Icon name="check" size={16} className={inverse ? 'text-[#ead096]' : 'text-[#806331]'} />{feature}</li>)}</ul>
    <div className="mt-auto"><Button tone={inverse ? 'gold' : 'primary'} onClick={inverse ? undefined : onStartPlanning} to={inverse ? '#organizers' : undefined} arrow>{choice.cta}</Button></div>
  </article>
}
