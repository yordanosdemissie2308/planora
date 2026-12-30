import { usePublicPreview } from '../../../app/providers/PublicPreviewProvider'
import { Button } from '../../../components/ui/Button'
import { Eyebrow } from '../../../components/ui/SectionHeading'
import { Icon } from '../../../components/ui/Icon'
import { Photo } from '../../../components/ui/Photo'
import { sectionSpacing, wrap } from '../../../lib/styles'

const benefits = [
  'Showcase your professional portfolio',
  'Publish your services and packages',
  'Connect with potential clients',
  'Manage inquiries and proposals',
  'Organize projects and teams',
  'Build your professional reputation',
]

export function OrganizerCTASection() {
  const { join } = usePublicPreview()
  return <section id="professionals" className={`${wrap} ${sectionSpacing}`}>
    <div className="grid overflow-hidden rounded-2xl bg-forest text-white lg:grid-cols-[1.2fr_1fr]">
      <div className="p-6 sm:p-11 lg:p-12"><Eyebrow inverse>FOR EVENT PROFESSIONALS</Eyebrow><h2 className="mt-4 font-editorial text-[clamp(2rem,4.2vw,3.15rem)] leading-[1.12] tracking-[-.04em]">Your Expertise Deserves a Bigger Stage</h2><p className="mt-4 text-base leading-7 text-[#f5eee0]">Join a growing marketplace where clients discover talented event professionals, explore your portfolio, request your services, and collaborate with you on extraordinary events.</p><ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">{benefits.map((item) => <li key={item} className="flex items-start gap-2"><Icon name="check" size={17} className="text-[#e5c88f]" />{item}</li>)}</ul><div className="mt-7 flex flex-wrap gap-3"><Button tone="gold" arrow onClick={() => join()}>Join as a Professional Organizer</Button><Button tone="light" onClick={() => join(true)}>Register Your Event Company</Button></div></div>
      <Photo name="planner" alt="Event planner coordinating a celebration in a decorated ballroom" className="h-64 w-full object-center lg:h-full" />
    </div>
  </section>
}
