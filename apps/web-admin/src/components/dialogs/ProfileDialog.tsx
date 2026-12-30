import { button } from '../../styles'
import type { Go } from '../../types'
import { Avatar } from '../ui/Avatar'
import { Dialog } from '../ui/Dialog'
import { Icon } from '../ui/Icon'

type ProfileDialogProps = { close: () => void; go: Go }

export function ProfileDialog({ close, go }: ProfileDialogProps) {
  return (
    <Dialog title="Super Admin profile" close={close}>
      <div className="flex items-center gap-3"><Avatar/><div><strong>Olivia Bennett</strong><p className="text-muted">Super Admin · Demo profile</p></div></div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className={button} onClick={() => go('settings')}><Icon name="settings" size={17}/> Settings & account</button>
        <button className={button} onClick={() => go('signin')}><Icon name="shield" size={17}/> Sign-in preview</button>
      </div>
    </Dialog>
  )
}
