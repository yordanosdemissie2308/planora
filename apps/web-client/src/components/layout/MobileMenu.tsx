import type { KeyboardEventHandler } from 'react'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { textButton } from '../../lib/styles'
import { isOrganizersPath } from '../../app/router'
import { marketplaceNav, organizerNav, primaryNav, serviceMenu } from '../../data/navigation'

type MobileMenuProps = {
  onClose: () => void
  onSelectService: (serviceIndex: number) => void
  onLogin: () => void
  onGetStarted: () => void
  onKeyDown: KeyboardEventHandler<HTMLElement>
}

export function MobileMenu({ onClose, onSelectService, onLogin, onGetStarted, onKeyDown }: MobileMenuProps) {
  const onOrganizers = isOrganizersPath()
  const links = [primaryNav[0], primaryNav[1], marketplaceNav, primaryNav[2], organizerNav]

  return <nav id="mobile-nav" aria-label="Mobile navigation" className="absolute inset-x-0 top-full max-h-[calc(100dvh-75px)] overflow-auto border-b border-line bg-ivory px-5 py-4 shadow-lg lg:hidden" onKeyDown={onKeyDown}>
    {links.map(({ label, target }) => {
      const active = target === marketplaceNav.target && onOrganizers
      return <a href={target} key={label} aria-current={active ? 'page' : undefined} className={`${textButton} flex ${active ? 'underline underline-offset-4' : ''}`} onClick={onClose}>{label}</a>
    })}
    <details className="text-forest"><summary className="flex min-h-11 items-center gap-2 text-sm font-bold">Services <Icon name="chevron" size={15} /></summary>{serviceMenu.map((item) => <button key={item.label} className="block min-h-11 pl-4 text-left text-sm" onClick={() => onSelectService(item.serviceIndex)}>{item.label}</button>)}</details>
    <div className="mt-2 flex flex-wrap gap-4"><Button onClick={onGetStarted}>Get Started</Button><button className={textButton} onClick={onLogin}>Log In</button></div>
  </nav>
}
