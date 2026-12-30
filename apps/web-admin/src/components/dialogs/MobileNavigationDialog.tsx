import type { Go } from '../../types'
import { Icon } from '../ui/Icon'
import { Sidebar } from '../layout/Sidebar'

type MobileNavigationDialogProps = { pageId: string; go: Go; close: () => void }

export function MobileNavigationDialog({ pageId, go, close }: MobileNavigationDialogProps) {
  return (
    <dialog aria-label="Workspace navigation" ref={node => { if (node && !node.open) node.showModal() }} onCancel={event => { event.preventDefault(); close() }} onClick={event => { if (event.target === event.currentTarget) close() }} className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[min(86vw,300px)] max-w-none overflow-hidden bg-pine p-0 backdrop:bg-pine/50">
      <div className="h-full">
        <button onClick={close} aria-label="Close navigation" className="absolute top-4 right-2 z-10 grid size-11 place-items-center rounded-lg text-white hover:bg-white/10"><Icon name="x"/></button>
        <Sidebar page={pageId} go={go}/>
      </div>
    </dialog>
  )
}
