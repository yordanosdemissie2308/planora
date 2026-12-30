import type { Go } from '../../types'
import { Icon } from '../ui/Icon'

export function WelcomeBanner({ go }: { go: Go }) {
  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  return (
    <section aria-label="Welcome" className="relative isolate flex min-h-[152px] flex-wrap items-center justify-between gap-4 overflow-hidden rounded-xl bg-forest px-5 py-5 text-white sm:px-7">
      <svg aria-hidden="true" viewBox="0 0 490 180" preserveAspectRatio="xMaxYMid slice" className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full max-w-[545px] opacity-65"><g fill="none" stroke="#C6A76A" strokeWidth=".65">{Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx="375" cy="86" rx={59 + i * 13} ry={28 + i * 8} transform={`rotate(${-41 + i * 5} 375 86)`} opacity={.52 - i * .025}/>)}<path d="M426 29v22m-11-11h22M300 119v16m-8-8h16M466 113v12m-6-6h12"/><circle cx="330" cy="41" r="2"/><circle cx="404" cy="129" r="2"/></g></svg>
      <div className="max-sm:rounded-lg max-sm:bg-forest/90">
        <p className="flex items-center gap-2 text-xs font-bold tracking-[.17em] text-[#f0d39a] uppercase"><Icon name="spark" size={15}/> Executive workspace</p>
        <h2 className="mt-2 font-display text-[29px] leading-tight font-medium sm:text-[34px]">Welcome back, Olivia.</h2>
        <p className="mt-2 text-[#e1ebe5]">Track access, verification, and financial exceptions in one place.</p>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
        <span className="hidden items-center gap-2 rounded-full border border-[#d4bc87]/50 bg-pine px-3 py-1.5 text-[#f4e6c6] sm:inline-flex"><Icon name="calendar" size={15}/>{date}</span>
        <button className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#c6a76a]/60 bg-pine px-3 font-semibold text-[#f4e6c6] hover:bg-[#225044]" onClick={() => go('fayda')}><Icon name="shield" size={16}/> Fayda not connected <Icon name="right" size={15}/></button>
      </div>
    </section>
  )
}
