import { usePublicPreview } from '../../../app/providers/PublicPreviewProvider'
import { ServiceCard } from '../../../components/common/ServiceCard'
import { Button } from '../../../components/ui/Button'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { services } from '../../../data/services'
import { sectionSpacing, wrap } from '../../../lib/styles'

export function ServicesSection() {
  const { allServices, toggleAllServices, selectService } = usePublicPreview()
  return <section id="services" className={`${wrap} ${sectionSpacing}`}>
    <SectionHeading kicker="THE SERVICE MARKETPLACE" title="Everything Your Event Needs, All in One Place" copy="Discover the spaces, talent, and finishing touches that make an event yours." centered />
    <div className="mt-9 grid gap-4 min-[520px]:grid-cols-2 lg:grid-cols-3">
      {services.slice(0, allServices ? services.length : 6).map((service, index) => <ServiceCard key={service.title} service={service} onExplore={() => selectService(index)} />)}
    </div>
    <div className="mt-7 text-center"><Button tone="outline" arrow onClick={toggleAllServices}>{allServices ? 'Show Featured Services' : 'Explore Event Services'}</Button></div>
  </section>
}
