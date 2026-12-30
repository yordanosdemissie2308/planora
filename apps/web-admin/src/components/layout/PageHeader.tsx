import type { RefObject } from 'react'
import { periods } from '../../data/dashboard'
import { field } from '../../styles'
import type { Module } from '../../types'
import { Icon } from '../ui/Icon'

type PageHeaderProps = {
  page: Module
  period: number
  onPeriodChange: (period: number) => void
  onDownload: () => void
  headingRef: RefObject<HTMLHeadingElement | null>
}

function OverviewActions({ period, onPeriodChange, onDownload }: Pick<PageHeaderProps, 'period' | 'onPeriodChange' | 'onDownload'>) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="relative flex items-center">
        <span className="sr-only">Analytics reporting period</span>
        <span className="pointer-events-none absolute left-3 text-forest"><Icon name="calendar" size={17}/></span>
        <select value={period} onChange={event => onPeriodChange(Number(event.target.value))} className={`${field} appearance-none pr-8 pl-9 font-semibold text-forest`}>
          {periods.map((item, i) => <option value={i} key={item.days}>Last {item.days} days</option>)}
        </select>
        <span className="pointer-events-none absolute right-2.5 text-forest"><Icon name="down" size={15}/></span>
      </label>
      <button onClick={onDownload} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest px-3.5 font-semibold text-white hover:bg-pine"><Icon name="download" size={17}/>Export report</button>
    </div>
  )
}

export function PageHeader({ page, period, onPeriodChange, onDownload, headingRef }: PageHeaderProps) {
  const isOverview = page.id === 'overview'
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs font-bold tracking-[.14em] text-[#755a2c] uppercase"><span className="h-px w-5 bg-[#a58245]"/> {isOverview ? 'Planora administration' : 'Super Admin workspace'} <span className="ml-1 rounded-full bg-[#efe8d7] px-2 py-0.5 tracking-normal normal-case">Prototype</span></div>
        <h1 ref={headingRef} tabIndex={-1} className="font-display text-[34px] leading-[1.15] font-semibold tracking-[-.025em] text-ink sm:text-[40px]">{isOverview ? 'Super Admin Control Center' : page.label}</h1>
        <p className="mt-1.5 text-muted">{page.description}</p>
      </div>
      {isOverview && <OverviewActions period={period} onPeriodChange={onPeriodChange} onDownload={onDownload}/>}
    </div>
  )
}
