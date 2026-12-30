import { useState } from 'react'
import { Notice } from '../../components/ui/Notice'
import { box, h2, secondary } from '../../styles'

export function InterfaceStatesPage() {
  const [state, setState] = useState('Permission denied')
  const notices: Record<string, string> = { 'Permission denied': 'This role cannot open the requested record. Ask an authorized administrator to review your access.', 'Empty': 'There are no records in this queue.', 'Loading': 'Loading permitted records…', 'Error': 'The records could not be retrieved. No changes were made.', 'Integration unavailable': 'The provider is not connected. Leave verification unresolved.' }

  return (
    <section className={`${box} p-5`}>
      <h2 className={h2}>Interface states</h2>
      <div className="my-4 flex flex-wrap gap-2">
        {Object.keys(notices).map(option => <button key={option} className={`${secondary} ${state === option ? 'border-forest bg-[#eaf0eb]' : ''}`} aria-pressed={state === option} onClick={() => setState(option)}>{option}</button>)}
      </div>
      <div aria-live="polite">
        <Notice title={state} text={notices[state]} icon={state === 'Loading' ? 'clock' : 'shield'}/>
        {state === 'Loading' && <div aria-hidden="true" className="mt-4 grid gap-2">{[1, 2, 3].map(item => <span key={item} className="h-7 rounded-md bg-[#efece3] motion-safe:animate-pulse"/>)}</div>}
      </div>
    </section>
  )
}
