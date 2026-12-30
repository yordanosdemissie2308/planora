import type { Organizer } from '../../types'
import { Badge } from '../ui/Badge'
import { TextButton } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Photo } from '../ui/Photo'

export function OrganizerCard({ organizer, onViewProfile }: { organizer: Organizer; onViewProfile: () => void }) {
  return <article className="group overflow-hidden rounded-xl border border-line bg-white shadow-[0_5px_18px_#23322609]">
    <div className="relative overflow-hidden"><Photo name={organizer.photo} alt={`Sample ${organizer.category.toLowerCase()} portfolio`} className="h-49 w-full transition-transform duration-500 group-hover:scale-105" /><Badge className="absolute top-3 right-3">Sample profile</Badge></div>
    <div className="p-5">
      <div className="flex items-center gap-3"><span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e9eee8] font-editorial text-forest">{organizer.initials}</span><h3 className="font-editorial text-2xl leading-tight text-forest">{organizer.name}</h3></div>
      <p className="mt-3 text-sm text-muted">{organizer.tags}</p>
      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted"><Icon name="pin" size={16} />{organizer.city}<span aria-hidden="true">·</span>{organizer.years} years</p>
      <p className="mt-2 text-sm text-muted">{organizer.status} · Not yet reviewed</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-2 border-t border-line pt-2"><span className="text-sm font-bold text-forest">{organizer.price}</span><TextButton onClick={onViewProfile}>View Profile <Icon name="diagonal" size={15} /></TextButton></div>
    </div>
  </article>
}
