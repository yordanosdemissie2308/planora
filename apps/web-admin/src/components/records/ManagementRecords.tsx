import { iconButton } from '../../styles'
import type { Row } from '../../types'
import { dateText } from '../../utils/format'
import { Icon } from '../ui/Icon'
import { Status } from '../ui/Status'

type RowProps = { item: Row; open: (row: Row) => void }

function ManagementTableRow({ item, open }: RowProps) {
  return (
    <tr className="hover:bg-ivory">
      <th scope="row" className="px-4 py-3 font-semibold wrap-break-word sm:pl-5">{item.name}<span className="mt-0.5 block font-normal text-muted">{item.subtitle}</span></th>
      <td className="px-4 py-3 text-muted wrap-break-word">{item.category}</td>
      <td className="px-4 py-3"><Status value={item.status}/></td>
      <td className="px-4 py-3 text-muted">{dateText(item.day)}</td>
      <td className="px-4 py-3"><button onClick={() => open(item)} aria-label={`View details for ${item.name}`} className={iconButton}><Icon name="right" size={17}/></button></td>
    </tr>
  )
}

function ManagementListItem({ item, open }: RowProps) {
  return (
    <li className="px-4 py-2">
      <button onClick={() => open(item)} className="flex min-h-11 w-full items-center justify-between gap-2 rounded-md py-1.5 text-left">
        <span className="min-w-0"><strong className="block wrap-break-word">{item.name}</strong><span className="block wrap-break-word text-muted">{item.subtitle}</span><span className="block text-muted">{item.category} · {dateText(item.day)}</span></span>
        <span className="flex shrink-0 items-center gap-1"><Status value={item.status}/><Icon name="right" size={15}/></span>
      </button>
    </li>
  )
}

export function ManagementRecords({ rows, open }: { rows: Row[]; open: (row: Row) => void }) {
  return (
    <>
      <table className="hidden w-full table-fixed text-left md:table">
        <thead className="border-b border-line bg-[#fcfbf7] text-muted"><tr>{['Name / reference', 'Category', 'Status', 'Date', 'Details'].map((heading, i) => <th key={heading} scope="col" className={`px-4 py-3 font-semibold ${i === 0 ? 'w-[34%] sm:pl-5' : i === 1 ? 'w-[23%]' : i === 4 ? 'w-[78px]' : ''}`}>{heading}</th>)}</tr></thead>
        <tbody className="divide-y divide-line">{rows.map(item => <ManagementTableRow key={item.name} item={item} open={open}/>)}</tbody>
      </table>
      <ul className="divide-y divide-line md:hidden">{rows.map(item => <ManagementListItem key={item.name} item={item} open={open}/>)}</ul>
    </>
  )
}
