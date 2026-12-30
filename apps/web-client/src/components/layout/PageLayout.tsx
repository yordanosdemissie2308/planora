import type { ReactNode } from 'react'
import type { PublicNavigation } from '../../features/public-navigation/types/navigation'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

type PageLayoutProps = {
  navigation: PublicNavigation
  onSelectService: (serviceIndex: number) => void
  onGetStarted: () => void
  onLogin: (fromMobile: boolean) => void
  onOpenPanel: (title: string, copy: string) => void
  onJoin: (company: boolean) => void
  modal?: ReactNode
  afterFooter?: ReactNode
  children: ReactNode
}

export function PageLayout({ navigation, onSelectService, onGetStarted, onLogin, onOpenPanel, onJoin, modal, afterFooter, children }: PageLayoutProps) {
  return <div id="top">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-100 focus:bg-white focus:p-3">Skip to content</a>
    <Navbar navigation={navigation} onSelectService={onSelectService} onGetStarted={onGetStarted} onLogin={onLogin} />
    <main id="main">{children}</main>
    <Footer onOpenPanel={onOpenPanel} onSelectService={onSelectService} onJoin={onJoin} />
    {afterFooter}
    {modal}
  </div>
}
