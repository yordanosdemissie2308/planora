import { useState } from 'react'
import { chartTabs, periods, totals, valuesFor } from '../../data/dashboard'
import { card, titleClass } from '../../styles'
import { currency, format, relativeDate } from '../../utils/format'
import { Icon } from '../ui/Icon'

export function AnalyticsChart({ period }: { period: number }) {
  const [active, setActive] = useState(0)
  const tab = chartTabs[active]
  const values = valuesFor(tab, period)
  const previous = valuesFor(tab, period, true)
  const total = totals(values)
  const change = ((total / totals(previous) - 1) * 100).toFixed(1)
  const max = tab.step * 4 * tab.unit * periods[period].factor
  const coords = (series: number[]) => series.map((v, i) => [i * 600 / (series.length - 1), 152 - v / max * 142])
  const curve = (points: number[][]) => points.reduce((d, [x, y], i) => {
    if (!i) return `M${x},${y}`
    const [px, py] = points[i - 1]
    const mx = (px + x) / 2
    return `${d} C${mx},${py} ${mx},${y} ${x},${y}`
  }, '')
  const line = curve(coords(values))
  const labels = [0, .25, .5, .75, 1].map(f => relativeDate(-Math.round((periods[period].days - 1) * (1 - f))).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))

  return (
    <section className={`${card} min-w-0 p-4 sm:p-5`} aria-labelledby="analytics-heading">
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1"><div><h2 id="analytics-heading" className={titleClass}>Platform analytics</h2><p className="mt-1 text-muted">Compare activity across reporting periods.</p></div><span className="rounded-full bg-[#f4f1e9] px-2.5 py-1 text-xs font-semibold text-muted">Sample data</span></div>
      <div className="mt-3 flex flex-wrap gap-x-4 border-b border-line" aria-label="Analytics metrics">
        {chartTabs.map((item, i) => <button key={item.label} onClick={() => setActive(i)} aria-pressed={i === active} className={`min-h-11 border-b-2 px-0.5 font-semibold ${i === active ? 'border-forest text-forest' : 'border-transparent text-muted hover:text-forest'}`}>{item.label}</button>)}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2"><div><p className="text-muted">{active === 0 ? 'Total revenue' : active === 1 ? 'New registrations' : active === 4 ? 'Marketplace interactions' : `Total ${tab.label.toLowerCase()}`}</p><p className="mt-0.5 flex flex-wrap items-center gap-2 text-2xl font-bold tracking-tight text-forest">{active === 0 ? currency(total) : format.format(total)} <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f0e9] px-2 py-1 text-xs tracking-normal text-[#285844]"><Icon name="up" size={13}/> {change}%</span></p></div>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-muted"><span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-forest"/>Current</span><span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-[#a58245]"/>Previous</span></div>
      </div>
      <div className="mt-3 grid grid-cols-[max-content_minmax(0,1fr)] gap-x-2">
        <div aria-hidden="true" className="flex h-[151px] flex-col justify-between text-right text-xs text-muted">{[4, 3, 2, 1, 0].map(i => { const v = Math.round(max / 4 * i); return <span key={i}>{active === 0 ? (v ? `$${+(v / 1000).toFixed(1)}k` : '$0') : format.format(v)}</span> })}</div>
        <svg width="100%" height="155" viewBox="0 0 600 155" preserveAspectRatio="none" role="img" aria-label={`${tab.label}: ${format.format(total)} for the current period versus ${format.format(totals(previous))} in the previous period.`} className="overflow-visible">
          <defs><linearGradient id="area" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#719486" stopOpacity=".25"/><stop offset="1" stopColor="#719486" stopOpacity=".035"/></linearGradient></defs>
          {[10, 45.5, 81, 116.5, 152].map(y => <path key={y} d={`M0 ${y}H600`} stroke="#e7e2d7" strokeDasharray={y === 152 ? undefined : '4 4'} vectorEffect="non-scaling-stroke"/>)}
          <path d={`${line} L600,152 H0 Z`} fill="url(#area)"/>
          <path d={curve(coords(previous))} fill="none" stroke="#a58245" strokeWidth="1.7" strokeDasharray="5 5" vectorEffect="non-scaling-stroke"/>
          <path d={line} fill="none" stroke="#245d4b" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
        </svg>
        <div/><div className="flex justify-between gap-1 pt-1 text-xs text-muted">{labels.map((label, i) => <span key={`${label}-${i}`} className={i % 2 ? 'hidden sm:inline' : ''}>{label}</span>)}</div>
      </div>
    </section>
  )
}
