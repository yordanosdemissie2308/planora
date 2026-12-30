import { usePublicPreview } from '../../../app/providers/PublicPreviewProvider'
import { TestimonialCard } from '../../../components/common/TestimonialCard'
import { Container } from '../../../components/ui/Container'
import { IconButton } from '../../../components/ui/IconButton'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { testimonials } from '../../../data/testimonials'

export function TestimonialsSection() {
  const { testimonialIndex, nextTestimonial } = usePublicPreview()
  return <section className="border-y border-line bg-[#f3f0e7] py-15 sm:py-20" aria-roledescription="carousel" aria-label="Testimonials">
    <Container><SectionHeading kicker="CLIENT PERSPECTIVES" title="Real Experiences. Beautifully Organized." centered />
      <TestimonialCard testimonial={testimonials[testimonialIndex]} index={testimonialIndex} total={testimonials.length} />
      <div className="mt-4 flex justify-center gap-3">{[-1, 1].map((delta) => <IconButton key={delta} icon="arrow" iconClassName={delta < 0 ? 'rotate-180' : ''} aria-label={delta < 0 ? 'Previous testimonial' : 'Next testimonial'} className="grid size-11 place-items-center rounded-full border border-line bg-white text-forest hover:border-forest" onClick={() => nextTestimonial(delta)} />)}</div>
    </Container>
  </section>
}
