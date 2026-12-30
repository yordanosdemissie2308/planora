import { usePublicPreview } from '../../../app/providers/PublicPreviewProvider'
import { OrganizerCard } from '../../../components/common/OrganizerCard'
import { Button } from '../../../components/ui/Button'
import { Container } from '../../../components/ui/Container'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { organizers } from '../../../data/organizers'
import { field, sectionSpacing } from '../../../lib/styles'
import { MarketplacePreviewCard } from '../components/MarketplacePreviewCard'

export function OrganizerMarketplaceSection() {
  const {
    applied,
    category,
    setCategory,
    matches,
    visibleOrganizers,
    allOrganizers,
    toggleAllOrganizers,
    clearSearch,
    openOrganizerProfile,
  } = usePublicPreview()

  return <section id="organizers" className={`${sectionSpacing} border-y border-line bg-[#f3f0e7]`}>
    <Container>
      <div className="flex flex-wrap items-end justify-between gap-5"><SectionHeading kicker="THE ORGANIZER EDIT" title="Meet the Professionals Behind Extraordinary Events" copy="Discover talented independent planners and established event management companies ready to bring your ideas to life." /><Button tone="outline" arrow onClick={toggleAllOrganizers}>{allOrganizers || applied || category ? 'Back to Featured' : 'Explore All Organizers'}</Button></div>
      <p aria-live="polite" className="mt-5 text-sm text-muted">{applied || category ? `${matches.length} matching sample ${matches.length === 1 ? 'profile' : 'profiles'}` : 'Sample profiles · Illustrative portfolios and pricing'}</p>
      {(allOrganizers || applied) && <label className="mt-3 block max-w-sm text-sm font-bold text-forest">Specialty<select value={category} onChange={(e) => setCategory(e.target.value)} className={`${field} mt-1`}><option value="">All specialties</option>{organizers.map((org) => <option key={org.category}>{org.category}</option>)}</select></label>}
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleOrganizers.map((org) => <OrganizerCard key={org.name} organizer={org} onViewProfile={() => openOrganizerProfile(org)} />)}
      </div>
      {!matches.length && <MarketplacePreviewCard onClearSearch={clearSearch} />}
    </Container>
  </section>
}
