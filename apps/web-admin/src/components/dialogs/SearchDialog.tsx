import { modules } from '../../data/navigation'
import { findEnterpriseRecords } from '../../data/enterprise'
import { field } from '../../styles'
import type { Go } from '../../types'
import { Dialog } from '../ui/Dialog'
import { Icon } from '../ui/Icon'

type SearchDialogProps = { query: string; onQueryChange: (value: string) => void; close: () => void; go: Go }

export function SearchDialog({ query, onQueryChange, close, go }: SearchDialogProps) {
  const results = modules.filter(item => `${item.label} ${item.description}`.toLowerCase().includes(query.trim().toLowerCase()))
  const recordResults = findEnterpriseRecords(query)

  return (
    <Dialog title="Search workspace" close={close}>
      <label className="block font-semibold text-muted">Find a section or sample record<input autoFocus className={`${field} mt-1 block w-full`} value={query} onChange={event => onQueryChange(event.target.value)} placeholder="Try staff, Fayda, or FV-1048…"/></label>
      <ul className="mt-3 max-h-[48vh] divide-y divide-line overflow-auto">
        {recordResults.map(item => (
          <li key={`${item.page}:${item.id}`}>
            <button className="flex min-h-11 w-full items-center gap-2 rounded-md px-2 text-left hover:bg-ivory" onClick={() => go(item.page, `record:${item.id}`)}>
              <Icon name="file" size={17}/><span className="flex-1"><strong className="block">{item.name}</strong><span className="text-muted">{item.id} · Sample record</span></span><Icon name="right" size={15}/>
            </button>
          </li>
        ))}
        {results.map(item => (
          <li key={item.id}>
            <button className="flex min-h-11 w-full items-center gap-2 rounded-md px-2 text-left hover:bg-ivory" onClick={() => go(item.id)}>
              <span className="text-forest"><Icon name={item.icon} size={17}/></span><strong className="flex-1">{item.label}</strong><Icon name="right" size={15}/>
            </button>
          </li>
        ))}
      </ul>
      {!results.length && !recordResults.length && <p role="status" className="mt-3 text-muted">No sections or sample records match your search.</p>}
    </Dialog>
  )
}
