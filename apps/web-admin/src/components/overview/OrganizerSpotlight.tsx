import { button, card, titleClass } from '../../styles'
import type { Go } from '../../types'
import { Icon } from '../ui/Icon'

export function OrganizerSpotlight({ go }: { go: Go }) {
  return (
    <section className={`${card} p-4 sm:p-5`}>
      <h2 className={titleClass}>Organizer spotlight</h2>
      <p className="mt-1 text-muted">Studio Aster · Sample rating: 5.0 / 5</p>
      <button className={`${button} mt-3`} onClick={() => go('organizers')}>View organizers <Icon name="arrow" size={15}/></button>
    </section>
  )
}
