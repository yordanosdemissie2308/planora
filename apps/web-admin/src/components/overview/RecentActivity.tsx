import { useState } from 'react'
import { activity } from '../../data/dashboard'
import { button, card, titleClass } from '../../styles'
import type { Go } from '../../types'
import { Icon } from '../ui/Icon'
import { Status } from '../ui/Status'

export function RecentActivity({ go }: { go: Go }) {
  const [allActivity, setAllActivity] = useState(false)
  return (
    <section className={`${card} min-w-0 p-4 sm:p-5`}>
      <div className="flex flex-wrap items-start justify-between gap-2"><div><h2 className={titleClass}>Recent activity</h2><p className="mt-1 text-muted">A sample feed of updates across Planora.</p></div><button className={button} onClick={() => setAllActivity(!allActivity)} aria-expanded={allActivity}>{allActivity ? 'Show less' : 'View all activity'} <Icon name={allActivity ? 'down' : 'arrow'} size={16}/></button></div>
      <ul className="mt-2 divide-y divide-line">
        {activity.slice(0, allActivity ? activity.length : 4).map(item => (
          <li key={item.title}>
            <button onClick={() => go(item.id)} className="flex min-h-[64px] w-full flex-wrap items-center gap-x-3 gap-y-1 py-2 text-left hover:bg-ivory">
              <span className="grid size-9 place-items-center rounded-lg bg-[#eaf0eb] text-forest"><Icon name={item.icon} size={17}/></span>
              <span className="min-w-[145px] flex-1"><span className="block font-semibold">{item.title}</span><span className="block text-muted">{item.detail}</span></span>
              <Status value={item.status}/><span className="sm:min-w-[84px] sm:text-right text-muted">{item.time}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
