import { useEffect, useRef, useState } from 'react'
import { MobileNavigationDialog } from './components/dialogs/MobileNavigationDialog'
import { NotificationsDialog } from './components/dialogs/NotificationsDialog'
import { ProfileDialog } from './components/dialogs/ProfileDialog'
import { RecordDetailDialog } from './components/dialogs/RecordDetailDialog'
import { SearchDialog } from './components/dialogs/SearchDialog'
import { Footer } from './components/layout/Footer'
import { PageHeader } from './components/layout/PageHeader'
import { Sidebar } from './components/layout/Sidebar'
import { Topbar } from './components/layout/Topbar'
import { chartTabs, metrics, periods, queues, totals, valuesFor } from './data/dashboard'
import { enterprisePages } from './data/enterprise'
import { modules } from './data/navigation'
import { OverviewPage } from './pages/OverviewPage'
import { ManagementPage } from './pages/ManagementPage'
import { EnterprisePage } from './pages/enterprise/EnterprisePage'
import type { Go, Panel, Row } from './types'

export function App() {
  const [page, setPage] = useState(modules[0])
  const [initialStatus, setInitialStatus] = useState('')
  const [collapsed, setCollapsed] = useState(false)
  const [period, setPeriod] = useState(1)
  const [panel, setPanel] = useState<Panel>(null)
  const [query, setQuery] = useState('')
  const [detail, setDetail] = useState<Row | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const focusOnNavigate = useRef(false)

  const go: Go = (id, status = '') => {
    const next = modules.find(item => item.id === id)
    if (!next) return
    focusOnNavigate.current = true
    setPage(next); setInitialStatus(status); setPanel(null); setDetail(null); setAnnouncement('')
    window.scrollTo(0, 0)
    requestAnimationFrame(() => { if (focusOnNavigate.current) { heading.current?.focus({ preventScroll: true }); focusOnNavigate.current = false } })
  }

  const showSearch = () => { setQuery(''); setPanel('search') }

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) {
        event.preventDefault(); setQuery(''); setPanel('search')
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  function download() {
    const revenue = totals(valuesFor(chartTabs[0], period))
    const data = [['Planora sample report', 'Value'], ['Analytics period (days)', String(periods[period].days)], ['Sample revenue (USD)', String(revenue)], ...metrics.map(item => [item.label, String(item.value)]), ['Pending verifications', String(queues[0].count)]]
    const url = URL.createObjectURL(new Blob([data.map(line => line.join(',')).join('\r\n')], { type: 'text/csv' }))
    const link = document.createElement('a'); link.href = url; link.download = 'planora-sample-report.csv'; link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setAnnouncement('Sample report downloaded.')
  }

  const isOverview = page.id === 'overview'

  return (
    <div className="min-h-screen">
      <a className="sr-only rounded-lg bg-white p-3 text-forest focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50" href="#main">Skip to content</a>
      <aside className={`fixed inset-y-0 left-0 z-20 hidden md:block ${collapsed ? 'w-[72px]' : 'w-[232px] 2xl:w-[252px]'}`}><Sidebar page={page.id} go={go} collapsed={collapsed}/></aside>
      <div className={collapsed ? 'md:ml-[72px]' : 'md:ml-[232px] 2xl:ml-[252px]'}>
        <Topbar
          pageLabel={page.label}
          collapsed={collapsed}
          menuOpen={panel === 'menu'}
          onOpenMenu={() => setPanel('menu')}
          onToggleCollapse={() => setCollapsed(!collapsed)}
          onShowSearch={showSearch}
          onOpenNotifications={() => setPanel('notifications')}
          onOpenProfile={() => setPanel('profile')}
        />
        <main id="main" className="mx-auto max-w-[1720px] space-y-5 px-3.5 pt-5 pb-8 sm:px-6 xl:px-8">
          <PageHeader page={page} period={period} onPeriodChange={setPeriod} onDownload={download} headingRef={heading}/>
          {announcement && <p role="status" className="rounded-lg border border-line bg-white px-3 py-2 font-semibold text-forest">{announcement}</p>}
          {isOverview
            ? <OverviewPage go={go} period={period}/>
            : enterprisePages.includes(page.id)
              ? <EnterprisePage key={`${page.id}:${initialStatus}`} id={page.id} filter={initialStatus} go={go}/>
              : <ManagementPage key={`${page.id}:${initialStatus}`} page={page} initialStatus={initialStatus} open={setDetail} go={go}/>}
          <Footer/>
        </main>
      </div>
      {panel === 'menu' && <MobileNavigationDialog pageId={page.id} go={go} close={() => setPanel(null)}/>}
      {panel === 'search' && <SearchDialog query={query} onQueryChange={setQuery} close={() => setPanel(null)} go={go}/>}
      {panel === 'notifications' && <NotificationsDialog close={() => setPanel(null)} go={go}/>}
      {panel === 'profile' && <ProfileDialog close={() => setPanel(null)} go={go}/>}
      {detail && <RecordDetailDialog detail={detail} close={() => setDetail(null)}/>}
    </div>
  )
}

export default App
