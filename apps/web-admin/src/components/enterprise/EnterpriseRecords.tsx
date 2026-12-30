import { secondary } from '../../styles'
import type { Entry } from '../../types'
import { Icon } from '../ui/Icon'
import { Status } from '../ui/Status'

type EnterpriseRowProps = { item: Entry; onSelect: (item: Entry) => void }

function EnterpriseTableRow({ item, onSelect }: EnterpriseRowProps) {
  return (
    <tr className="hover:bg-ivory">
      <th scope="row" className="px-4 py-3 wrap-break-word">{item.name}<span className="block font-normal text-muted">{item.id}</span></th>
      <td className="px-3 py-2 wrap-break-word">{item.area}</td>
      <td className="px-3 py-2 wrap-break-word">{item.owner}</td>
      <td className="px-3 py-2"><Status value={item.status}/></td>
      <td className="px-3 py-2"><button className={`${secondary} px-2.5`} aria-label={`View ${item.name}`} onClick={() => onSelect(item)}><Icon name="right" size={17}/></button></td>
    </tr>
  )
}

function EnterpriseMobileItem({ item, onSelect }: EnterpriseRowProps) {
  return (
    <li>
      <button className="flex min-h-11 w-full flex-wrap items-center justify-between gap-2 p-3 text-left hover:bg-ivory" onClick={() => onSelect(item)}>
        <span className="min-w-0 flex-1 wrap-break-word"><strong className="block">{item.name}</strong><span className="text-muted">{item.id} · {item.area}</span></span>
        <span className="flex items-center gap-1"><Status value={item.status}/><Icon name="right" size={15}/></span>
      </button>
    </li>
  )
}

type EnterpriseRecordsProps = { rows: Entry[]; isPeople: boolean; id: string; onSelect: (item: Entry) => void }

export function EnterpriseRecords({ rows, isPeople, id, onSelect }: EnterpriseRecordsProps) {
  return (
    <>
      <table className="hidden w-full table-fixed text-left lg:table">
        <thead className="border-b border-line bg-[#fcfbf7] text-muted"><tr><th scope="col" className="w-[29%] p-4">Name / reference</th><th scope="col" className="p-3">{isPeople ? 'Department' : 'Category'}</th><th scope="col" className="p-3">{isPeople ? 'Role' : id === 'onboarding' ? 'Service' : 'Assigned to'}</th><th scope="col" className="p-3">Status</th><th scope="col" className="w-[88px] p-3">Details</th></tr></thead>
        <tbody className="divide-y divide-line">{rows.map(item => <EnterpriseTableRow key={item.id} item={item} onSelect={onSelect}/>)}</tbody>
      </table>
      <ul className="divide-y divide-line lg:hidden">{rows.map(item => <EnterpriseMobileItem key={item.id} item={item} onSelect={onSelect}/>)}</ul>
    </>
  )
}

export function EnterpriseEmptyState() {
  return <div className="grid min-h-40 place-content-center gap-1 p-4 text-center"><strong>No matching records</strong><p className="text-muted">Try another search or clear the filters.</p></div>
}
