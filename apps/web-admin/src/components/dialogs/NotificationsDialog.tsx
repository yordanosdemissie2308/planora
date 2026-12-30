import { activity } from '../../data/dashboard'
import { button } from '../../styles'
import type { Go } from '../../types'
import { Dialog } from '../ui/Dialog'
import { Icon } from '../ui/Icon'

type NotificationsDialogProps = { close: () => void; go: Go }

export function NotificationsDialog({ close, go }: NotificationsDialogProps) {
  return (
    <Dialog title="Notifications" close={close}>
      <p className="mb-2 text-muted">Example alerts from the Planora workspace.</p>
      <ul className="divide-y divide-line">
        {activity.slice(0, 4).map(item => (
          <li key={item.title}>
            <button onClick={() => go(item.id)} className="flex min-h-11 w-full items-center gap-2 rounded-md px-1 py-2 text-left hover:bg-ivory">
              <Icon name={item.icon} size={17}/><span className="flex-1"><strong className="block">{item.title}</strong><span className="text-muted">{item.detail}</span></span><Icon name="right" size={15}/>
            </button>
          </li>
        ))}
      </ul>
      <button onClick={() => go('notifications')} className={`${button} mt-3`}>View all notifications <Icon name="arrow" size={17}/></button>
    </Dialog>
  )
}
