import { usePublicPreview } from '../../../app/providers/PublicPreviewProvider'
import { Button } from '../../../components/ui/Button'
import { Eyebrow } from '../../../components/ui/SectionHeading'
import { Icon } from '../../../components/ui/Icon'
import { Photo } from '../../../components/ui/Photo'
import { wrap } from '../../../lib/styles'
import { HeroSearchForm } from '../components/HeroSearchForm'

export function HeroSection() {
  const { planning } = usePublicPreview()
  return <>
    <section aria-labelledby="hero-title" className="relative isolate bg-pine text-white">
      <Photo name="estate" alt="" eager className="absolute inset-0 -z-20 h-full w-full object-[62%_55%]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,31,25,.94)_0%,rgba(8,31,25,.78)_29%,rgba(8,31,25,.27)_66%,rgba(8,31,25,.10)_100%)] max-sm:bg-[linear-gradient(90deg,rgba(8,31,25,.94),rgba(8,31,25,.65))]" />
      <div className={`${wrap} pt-14 pb-22 sm:pt-[76px] sm:pb-[116px]`}>
        <Eyebrow inverse>THE EVENT PLANNING MARKETPLACE</Eyebrow>
        <h1 id="hero-title" className="mt-5 font-editorial text-[clamp(2.75rem,5.65vw,5.2rem)] leading-[1.045] tracking-[-.057em]">Your Event. Your Vision.<br className="hidden sm:block" /> <em className="font-normal text-[#e5c88f]">Perfectly Planned.</em></h1>
        <p className="mt-6 max-w-[515px] text-base leading-7 text-[#fff9ee] sm:text-[17px]">Plan your own unforgettable event or connect with experienced event professionals who bring your vision to life. From intimate celebrations to extraordinary occasions, everything starts here.</p>
        <div className="mt-7 grid w-fit gap-3 min-[510px]:flex"><Button tone="gold" onClick={planning} arrow>Start Planning Your Event</Button><Button tone="light" to="#organizers">Find an Event Organizer</Button></div>
        <p className="mt-5 flex max-w-md items-center gap-2 text-sm leading-5 text-[#fbf1dd]"><Icon name="shield" size={17} className="text-[#e5c88f]" />Your vision, supported by the right people, every step of the way.</p>
      </div>
    </section>
    <HeroSearchForm />
  </>
}
