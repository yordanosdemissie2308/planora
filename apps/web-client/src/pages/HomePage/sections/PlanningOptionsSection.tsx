import { usePublicPreview } from '../../../app/providers/PublicPreviewProvider'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { wrap } from '../../../lib/styles'
import type { PlanningChoice } from '../../../types'
import { PlanningOptionCard } from '../components/PlanningOptionCard'

const choices: PlanningChoice[] = [
  { icon: 'list', title: 'Plan It Yourself', copy: 'Take control of your event with smart planning tools, budgets, schedules, checklists, and access to trusted service providers.', features: ['Create your event plan', 'Organize your budget', 'Manage your timeline', 'Find venues and vendors', 'Track tasks and progress'], cta: 'Start Planning' },
  { icon: 'users', title: 'Plan With Professionals', copy: 'Find experienced event planners and trusted event management companies who can help you plan, coordinate, and deliver an unforgettable event.', features: ['Explore professional organizers', 'Compare portfolios and experience', 'Request quotations', 'Communicate directly', 'Hire and collaborate'], cta: 'Find Your Organizer' },
]

export function PlanningOptionsSection() {
  const { planning } = usePublicPreview()
  return <section id="planning" className={`${wrap} pt-14 pb-18 sm:pt-17 sm:pb-24`}>
    <SectionHeading kicker="TWO WAYS TO CELEBRATE" title="How Would You Like to Plan Your Event?" centered copy="Take the lead yourself or find an expert to bring it all together." />
    <div className="mt-9 grid gap-5 md:grid-cols-2">
      {choices.map((choice, i) => <PlanningOptionCard key={choice.title} choice={choice} index={i} onStartPlanning={planning} />)}
    </div>
  </section>
}
