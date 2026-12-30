import { useState, type FormEvent } from 'react'
import { footerColumns, footerTargets, socialLinks } from '../../data/navigation'
import { Brand } from '../../features/public-navigation/components/Brand'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { IconButton } from '../ui/IconButton'
import { Input } from '../ui/Input'

type FooterProps = {
  onOpenPanel: (title: string, copy: string) => void
  onSelectService: (serviceIndex: number) => void
  onJoin: (company: boolean) => void
}

export function Footer({ onOpenPanel, onSelectService, onJoin }: FooterProps) {
  const [newsletter, setNewsletter] = useState(false)

  const submitNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNewsletter(true)
  }

  return <footer id="footer" className="bg-pine pt-12 text-[#f2ecdf]">
    <Container>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <Brand footer />
          <p className="mt-3 max-w-58 text-sm leading-6">A marketplace for thoughtful events and the professionals who bring them to life.</p>
          <div className="mt-3 flex gap-2">{socialLinks.map(({ icon, label }) => <IconButton key={label} icon={icon} iconSize={17} aria-label={label} onClick={() => onOpenPanel(label, 'Social channels are not linked in this homepage preview.')} className="grid size-11 place-items-center rounded-full border border-[#668077] text-white hover:bg-forest" />)}</div>
        </div>
        {footerColumns.map(({ title, items }) => <div key={title}><h3 className="mb-2 text-sm font-bold text-[#e9cf99]">{title}</h3>{items.map((item) => {
          const target = footerTargets[item]
          return target
            ? <a key={item} href={target} className="flex min-h-11 items-center text-sm hover:underline">{item}</a>
            : <button key={item} className="block min-h-11 text-left text-sm hover:underline" onClick={() => item === 'Venues' ? onSelectService(0) : item === 'Register Your Company' || item === 'List Your Services' ? onJoin(item === 'Register Your Company') : onOpenPanel(item, 'This resource is not connected in the homepage preview.')}>{item}</button>
        })}</div>)}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#668077] py-6"><div><label htmlFor="newsletter" className="font-editorial text-xl text-white">A little inspiration in your inbox</label><p className="mt-1 text-sm">Event ideas and marketplace news. Preview only.</p></div><form className="flex w-full max-w-md flex-wrap gap-2" onSubmit={submitNewsletter}><Input id="newsletter" className="flex-1 basis-40" type="email" placeholder="Your email address" required onChange={() => setNewsletter(false)} /><Button tone="gold" submit>Subscribe</Button>{newsletter && <p role="status" className="w-full text-sm text-[#e9cf99]">Subscription preview complete. No email was sent or stored.</p>}</form></div>
      <div className="flex flex-wrap justify-between gap-2 py-5 text-sm"><p>© {new Date().getFullYear()} Occasion. All rights reserved.</p><p>Marketplace homepage preview</p></div>
    </Container>
  </footer>
}
