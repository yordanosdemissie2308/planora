import { AnalyticsChart } from '../components/overview/AnalyticsChart'
import { EventCategories } from '../components/overview/EventCategories'
import { ExecutiveSignals } from '../components/overview/ExecutiveSignals'
import { NeedsAttention } from '../components/overview/NeedsAttention'
import { OrganizerSpotlight } from '../components/overview/OrganizerSpotlight'
import { PlatformMetrics } from '../components/overview/PlatformMetrics'
import { RecentActivity } from '../components/overview/RecentActivity'
import { WelcomeBanner } from '../components/overview/WelcomeBanner'
import type { Go } from '../types'

type OverviewPageProps = { go: Go; period: number }

export function OverviewPage({ go, period }: OverviewPageProps) {
  return (
    <>
      <WelcomeBanner go={go}/>
      <ExecutiveSignals go={go}/>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,2.05fr)_minmax(300px,1fr)]">
        <AnalyticsChart period={period}/>
        <NeedsAttention go={go}/>
      </div>
      <PlatformMetrics go={go}/>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,2.05fr)_minmax(300px,1fr)]">
        <RecentActivity go={go}/>
        <div className="grid gap-4"><EventCategories/><OrganizerSpotlight go={go}/></div>
      </div>
    </>
  )
}
