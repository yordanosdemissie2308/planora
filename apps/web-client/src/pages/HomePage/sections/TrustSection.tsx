import { Container } from '../../../components/ui/Container'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { Icon } from '../../../components/ui/Icon'
import { sectionSpacing } from '../../../lib/styles'
import type { TrustPoint } from '../../../types'

const trust: TrustPoint[] = [
  { icon: 'shield', title: 'Verified professional profiles', copy: 'See which profiles have completed verification.' },
  { icon: 'list', title: 'Transparent proposals', copy: 'Review the scope and costs before making a decision.' },
  { icon: 'chat', title: 'Organized communication', copy: 'Keep project conversations together.' },
  { icon: 'calendar', title: 'Clear booking agreements', copy: 'Review terms and responsibilities before booking.' },
  { icon: 'lock', title: 'Payments where supported', copy: 'Check available payment options before confirming.' },
  { icon: 'star', title: 'Reviews from completed projects', copy: 'Use feedback from past projects to inform your choice.' },
  { icon: 'check', title: 'Event progress tracking', copy: 'Keep track of tasks, timelines, and milestones.' },
]

export function TrustSection() {
  return <section className={`${sectionSpacing} border-y border-line bg-[#f3f0e7]`}>
    <Container><SectionHeading kicker="BUILT FOR PEACE OF MIND" title="Plan With Confidence" copy="Know who you’re working with, what’s included, and what comes next." centered />
      <div className="mt-8 flex flex-wrap justify-center gap-3">{trust.map((point) => <article key={point.title} className="w-full rounded-xl border border-line bg-ivory p-5 sm:w-[calc(50%-8px)] lg:w-[calc(25%-10px)]"><Icon name={point.icon} className="text-[#826331]" /><h3 className="mt-2 text-sm font-bold text-forest">{point.title}</h3><p className="mt-1.5 text-sm leading-6 text-muted">{point.copy}</p></article>)}</div>
    </Container>
  </section>
}
