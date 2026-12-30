import { FAQSection } from './sections/FAQSection'
import { FeaturedEventsSection } from './sections/FeaturedEventsSection'
import { FinalCTASection } from './sections/FinalCTASection'
import { HeroSection } from './sections/HeroSection'
import { HowItWorksSection } from './sections/HowItWorksSection'
import { OrganizerCTASection } from './sections/OrganizerCTASection'
import { OrganizerMarketplaceSection } from './sections/OrganizerMarketplaceSection'
import { PlanningOptionsSection } from './sections/PlanningOptionsSection'
import { ServicesSection } from './sections/ServicesSection'
import { TestimonialsSection } from './sections/TestimonialsSection'
import { TrustSection } from './sections/TrustSection'

export function HomePage() {
  return <>
    <HeroSection />
    <PlanningOptionsSection />
    <OrganizerMarketplaceSection />
    <ServicesSection />
    <HowItWorksSection />
    <FeaturedEventsSection />
    <TrustSection />
    <OrganizerCTASection />
    <TestimonialsSection />
    <FAQSection />
    <FinalCTASection />
  </>
}
