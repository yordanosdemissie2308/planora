import { SectionHeading } from '../../../components/ui/SectionHeading'
import { Icon } from '../../../components/ui/Icon'
import { Container } from '../../../components/ui/Container'
import { sectionSpacing } from '../../../lib/styles'
import type { ProcessStep } from '../../../types'

const steps: ProcessStep[] = [
  { icon: 'spark', title: 'Share Your Vision', copy: 'Tell us what you are planning, your preferred date, location, and budget.' },
  { icon: 'search', title: 'Discover Your Options', copy: 'Explore professionals, services, venues, and planning tools.' },
  { icon: 'chat', title: 'Plan & Collaborate', copy: 'Communicate with your organizer, review proposals, coordinate tasks, and manage your budget.' },
  { icon: 'calendar', title: 'Celebrate Your Event', copy: 'Bring your plans to life with a clear schedule, an organized team, and everything ready for your big day.' },
]

export function HowItWorksSection() {
  return <section id="how-it-works" className={`${sectionSpacing} border-y border-line bg-[#f3f0e7]`}>
    <Container><SectionHeading kicker="A SIMPLE PROCESS" title="From Your Idea to an Unforgettable Event" centered />
      <ol className="relative mt-10 grid gap-7 md:grid-cols-4 before:absolute before:top-7 before:bottom-8 before:left-7 before:w-px before:bg-[#cdbd9a] md:before:inset-x-[12.5%] md:before:top-7 md:before:h-px md:before:w-auto">
        {steps.map((step, i) => <li key={step.title} className="relative grid grid-cols-[56px_1fr] items-start gap-4 md:flex md:flex-col md:items-center md:text-center"><div className="grid size-14 place-items-center rounded-full border border-[#cfbd96] bg-ivory text-forest"><Icon name={step.icon} size={22} /></div><div><span className="text-xs font-bold tracking-[.15em] text-[#795c2c]">STEP 0{i + 1}</span><h3 className="mt-1 font-editorial text-xl text-forest">{step.title}</h3><p className="mt-2 text-sm leading-6 text-muted">{step.copy}</p></div></li>)}
      </ol>
    </Container>
  </section>
}
