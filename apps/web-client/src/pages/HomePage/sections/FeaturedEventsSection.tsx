import { usePublicPreview } from '../../../app/providers/PublicPreviewProvider'
import { EventCard } from '../../../components/common/EventCard'
import { Button } from '../../../components/ui/Button'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { eventFilters } from '../../../data/events'
import { sectionSpacing, wrap } from '../../../lib/styles'

export function FeaturedEventsSection() {
  const { visibleEvents, eventFilter, setEventFilter, allEvents, toggleAllEvents, openEventDetails } = usePublicPreview()
  return <section id="events" className={`${wrap} ${sectionSpacing}`}>
    <div className="flex flex-wrap items-end justify-between gap-5"><SectionHeading kicker="THE OCCASION CALENDAR" title="Discover Events Worth Experiencing" copy="Find inspiration in a preview of what’s on." /><Button tone="outline" arrow onClick={toggleAllEvents}>{allEvents ? 'Show Featured Events' : 'Explore All Events'}</Button></div>
    <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter events">{['', ...eventFilters].map((item) => <button key={item} onClick={() => setEventFilter(item)} aria-pressed={eventFilter === item} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${eventFilter === item ? 'border-forest bg-forest text-white' : 'border-line bg-white text-forest hover:border-forest'}`}>{item || 'All'}</button>)}</div>
    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
      {visibleEvents.map((listing) => <EventCard key={listing.title} listing={listing} onViewEvent={() => openEventDetails(listing)} />)}
    </div>
  </section>
}
