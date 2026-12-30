import { button, card } from '../../styles'
import type { Go } from '../../types'
import { Icon } from '../ui/Icon'

export function SettingsShortcuts({ go }: { go: Go }) {
  return (
    <div className={`${card} grid gap-2 p-4 sm:grid-cols-2 xl:grid-cols-3`}>
      {[['Roles & access', 'roles'], ['Onboarding workflow', 'onboarding'], ['Fayda integration', 'fayda'], ['Payment configuration preview', 'office'], ['Audit & retention preview', 'audit'], ['Content & branding preview', 'content']].map(([label, id]) => (
        <button key={id} className={`${button} justify-between text-left`} onClick={() => go(id)}>{label}<Icon name="right" size={16}/></button>
      ))}
    </div>
  )
}
