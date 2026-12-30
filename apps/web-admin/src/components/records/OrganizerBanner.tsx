import { button, card } from '../../styles'
import type { Go } from '../../types'
import { Icon } from '../ui/Icon'

export function OrganizerBanner({ go }: { go: Go }) {
  return (
    <div className={`${card} flex flex-wrap items-center justify-between gap-3 p-4`}>
      <p className="text-muted">Review registration-linked organizer records and separate identity from marketplace eligibility.</p>
      <button className={button} onClick={() => go('onboarding')}>Open organizer onboarding <Icon name="arrow" size={16}/></button>
    </div>
  )
}
