import type { Row } from '../../types'
import { dateText } from '../../utils/format'
import { Dialog } from '../ui/Dialog'
import { Status } from '../ui/Status'

type RecordDetailDialogProps = { detail: Row; close: () => void }

export function RecordDetailDialog({ detail, close }: RecordDetailDialogProps) {
  return (
    <Dialog title={detail.name} close={close}>
      <p className="text-muted">{detail.subtitle}</p>
      <dl className="mt-4 space-y-3 rounded-lg border border-line bg-ivory p-4">
        <div className="flex items-center justify-between gap-4"><dt className="font-semibold">Status</dt><dd><Status value={detail.status}/></dd></div>
        <div className="flex justify-between gap-4"><dt className="font-semibold">Category</dt><dd className="text-right">{detail.category}</dd></div>
        <div className="flex justify-between gap-4"><dt className="font-semibold">Date</dt><dd>{dateText(detail.day)}</dd></div>
      </dl>
      {detail.note && <p className="mt-3">{detail.note}</p>}
      <p className="mt-4 text-muted">Sample record · Read-only preview</p>
    </Dialog>
  )
}
