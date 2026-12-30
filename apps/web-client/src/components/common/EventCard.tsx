import { futureDate } from '../../lib/dates'
import type { EventListing } from '../../types'
import { TextButton } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Photo } from '../ui/Photo'

export function EventCard({ listing, onViewEvent }: { listing: EventListing; onViewEvent: () => void }) {
  return <article className="overflow-hidden rounded-xl border border-line bg-white">
    <Photo name={listing.photo} alt="" className="h-40 w-full" />
    <div className="p-5"><p className="text-xs font-bold tracking-[.1em] text-[#795c2c] uppercase">{listing.type} · Sample event</p><h3 className="mt-2 font-editorial text-2xl text-forest">{listing.title}</h3><p className="mt-3 flex items-center gap-2 text-sm text-muted"><Icon name="calendar" size={16} />{futureDate(listing.days)}</p><p className="mt-2 flex items-center gap-2 text-sm text-muted"><Icon name="pin" size={16} />{listing.city}</p><p className="mt-2 text-sm text-muted">Hosted by {listing.host}</p><div className="mt-3 flex flex-wrap items-center justify-between gap-x-2 border-t border-line pt-1"><p className="text-sm text-muted">{listing.ticket}</p><TextButton onClick={onViewEvent}>View Event <Icon name="diagonal" size={15} /></TextButton></div></div>
  </article>
}
