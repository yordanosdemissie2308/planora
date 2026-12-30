import { isOrganizersPath } from '../../app/router'
import { marketplaceNav, organizerNav, primaryNav } from '../../data/navigation'
import type { PublicNavigation } from '../../features/public-navigation/types/navigation'
import { Brand } from '../../features/public-navigation/components/Brand'
import { ServicesDropdown } from '../../features/public-navigation/components/ServicesDropdown'
import { textButton } from '../../lib/styles'
import { Button, TextButton } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { MobileMenu } from './MobileMenu'

type NavbarProps = {
  onSelectService: (serviceIndex: number) => void
  onGetStarted: () => void
  onLogin: (fromMobile: boolean) => void
  navigation: PublicNavigation
}

export function Navbar({ onSelectService, onGetStarted, onLogin, navigation }: NavbarProps) {
  const { mobile, setMobile, servicesOpen, setServicesOpen, onServicesKeyDown, onServicesBlur, onMobileKeyDown } = navigation
  const onOrganizers = isOrganizersPath()

  return <header className="sticky top-0 z-40 border-b border-line bg-ivory">
    <div className="relative mx-auto flex min-h-[74px] max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-8 xl:px-14">
      <Brand />
      <nav aria-label="Main navigation" className="hidden items-center gap-4 lg:flex xl:gap-6">
        {primaryNav.slice(0, 2).map(({ label, target }) => <TextButton to={target} key={label}>{label}</TextButton>)}
        <ServicesDropdown open={servicesOpen} onToggle={() => setServicesOpen(!servicesOpen)} onSelect={onSelectService} onKeyDown={onServicesKeyDown} onBlur={onServicesBlur} />
        <TextButton to={marketplaceNav.target} ariaCurrent={onOrganizers ? 'page' : undefined} className={onOrganizers ? 'underline underline-offset-4' : ''}>{marketplaceNav.label}</TextButton>
        <TextButton to={primaryNav[2].target}>{primaryNav[2].label}</TextButton>
      </nav>
      <div className="hidden items-center gap-4 lg:flex xl:gap-6">
        <TextButton to={organizerNav.target}>{organizerNav.label}</TextButton>
        <button className={textButton} onClick={() => onLogin(false)}>Log In</button>
        <Button onClick={onGetStarted}>Get Started</Button>
      </div>
      <button className="grid size-11 place-items-center rounded-md border border-line text-forest lg:hidden" aria-label={mobile ? 'Close navigation' : 'Open navigation'} aria-expanded={mobile} aria-controls="mobile-nav" onClick={() => setMobile(!mobile)}><Icon name={mobile ? 'close' : 'menu'} /></button>
      {mobile && <MobileMenu onClose={() => setMobile(false)} onSelectService={onSelectService} onLogin={() => onLogin(true)} onGetStarted={onGetStarted} onKeyDown={onMobileKeyDown} />}
    </div>
  </header>
}
