import { useEffect, useState } from 'react'
import { PreviewModal } from '../components/common/PreviewModal'
import { PageLayout } from '../components/layout/PageLayout'
import { HomePage } from '../pages/HomePage/HomePage'
import { OrganizerMarketplacePage } from '../pages/OrganizerMarketplacePage/OrganizerMarketplacePage'
import { isOrganizersPath } from './router'
import { PublicPreviewProvider, usePublicPreview } from './providers/PublicPreviewProvider'

function scrollToHash(hash: string) {
  if (!hash) {
    window.scrollTo(0, 0)
    return
  }
  const id = hash.replace(/^#/, '')
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      if (id === 'main') window.scrollTo({ top: 0 })
      else document.getElementById(id)?.scrollIntoView()
    })
  })
}

function PublicPage() {
  const {
    navigation,
    panel,
    closePanel,
    notice,
    draft,
    query,
    savePanel,
    selectService,
    planning,
    login,
    openPanel,
    join,
  } = usePublicPreview()
  const [pathname, setPathname] = useState(() => window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as Element | null)?.closest?.('a') as HTMLAnchorElement | null
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return
      const rawHref = anchor.getAttribute('href')
      if (!rawHref || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return

      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin) return

      if (rawHref.startsWith('#')) {
        if (isOrganizersPath(window.location.pathname)) {
          event.preventDefault()
          const nextUrl = `/${rawHref}`
          window.history.pushState(null, '', nextUrl)
          setPathname('/')
          navigation.closeMenus()
          scrollToHash(rawHref)
        }
        return
      }

      if (url.pathname !== window.location.pathname || url.hash) {
        event.preventDefault()
        window.history.pushState(null, '', url.pathname + url.search + url.hash)
        setPathname(url.pathname)
        navigation.closeMenus()
        scrollToHash(url.hash)
      }
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [navigation])

  const onOrganizers = isOrganizersPath(pathname)

  const handleSelectService = (index: number) => {
    if (onOrganizers && index < 0) {
      window.history.pushState(null, '', '/#services')
      setPathname('/')
      navigation.closeMenus()
      scrollToHash('#services')
      return
    }
    selectService(index)
  }

  return <PageLayout
    navigation={navigation}
    onSelectService={handleSelectService}
    onGetStarted={planning}
    onLogin={login}
    onOpenPanel={(title, copy) => openPanel({ title, copy })}
    onJoin={join}
    modal={panel && <PreviewModal panel={panel} close={closePanel} notice={notice} draft={draft} defaultCity={query.city} onSave={savePanel} />}
    afterFooter={onOrganizers ? <div className="h-16 sm:hidden" aria-hidden="true" /> : undefined}
  >
    {onOrganizers ? <OrganizerMarketplacePage /> : <HomePage />}
  </PageLayout>
}

export default function App() {
  return <PublicPreviewProvider><PublicPage /></PublicPreviewProvider>
}
