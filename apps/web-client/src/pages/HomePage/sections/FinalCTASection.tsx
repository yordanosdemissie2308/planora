import { usePublicPreview } from '../../../app/providers/PublicPreviewProvider'
import { Button } from '../../../components/ui/Button'
import { Eyebrow } from '../../../components/ui/SectionHeading'
import { wrap } from '../../../lib/styles'

export function FinalCTASection() {
  const { planning } = usePublicPreview()
  return <section className="relative isolate overflow-hidden bg-forest py-14 text-center text-white sm:py-20">
    <div className="pointer-events-none absolute -top-26 -right-18 -z-10 size-80 rounded-full border border-[#b59b67]/30 before:absolute before:inset-8 before:rounded-full before:border before:border-[#b59b67]/30 after:absolute after:inset-16 after:rounded-full after:border after:border-[#b59b67]/30" />
    <div className={`${wrap} flex flex-col items-center`}><Eyebrow inverse>MAKE IT AN OCCASION</Eyebrow><h2 className="mt-4 font-editorial text-[clamp(2.2rem,5vw,4rem)] leading-tight tracking-[-.05em]">Your Next Great Event Starts Here.</h2><p className="mt-4 max-w-xl text-base leading-7 text-[#f4eddf]">Whether you are planning it yourself or working with professionals, we help you turn your ideas into beautifully organized experiences.</p><div className="mt-6 flex flex-wrap justify-center gap-3"><Button tone="gold" onClick={planning} arrow>Start Planning</Button><Button tone="light" to="#organizers">Explore Professionals</Button></div></div>
  </section>
}
