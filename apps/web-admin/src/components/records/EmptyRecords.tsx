import { Icon } from '../ui/Icon'

export function EmptyRecords() {
  return (
    <div role="status" className="grid min-h-44 place-content-center justify-items-center gap-2 p-4 text-center">
      <span className="grid size-10 place-items-center rounded-lg bg-[#eaf0eb] text-forest"><Icon name="search"/></span>
      <h3 className="font-bold">No matching records</h3>
      <p className="text-muted">Try a different search or clear your filters.</p>
    </div>
  )
}
