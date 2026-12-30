import type { Service } from '../../types'
import { TextButton } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Photo } from '../ui/Photo'

export function ServiceCard({ service, onExplore }: { service: Service; onExplore: () => void }) {
  return <article className="group overflow-hidden rounded-xl border border-line bg-white">
    {service.photo && <Photo name={service.photo} alt="" className="h-36 w-full" />}
    <div className="px-5 pt-5 pb-3"><div className="flex items-center gap-3"><div className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f2ecdf] text-[#795c2c]"><Icon name={service.icon} size={19} /></div><h3 className="font-editorial text-xl leading-tight text-forest">{service.title}</h3></div><p className="mt-3 text-sm leading-6 text-muted">{service.copy}</p><TextButton ariaLabel={`Explore ${service.title}`} onClick={onExplore}>Explore <Icon name="arrow" size={15} /></TextButton></div>
  </article>
}
