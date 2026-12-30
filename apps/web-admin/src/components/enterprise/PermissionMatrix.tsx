import { useState } from 'react'
import { levels, matrix, roles, scopes } from '../../data/enterprise'
import { box, h2, input, primary, secondary } from '../../styles'
import { DetailList } from '../ui/DetailList'
import { Dialog } from '../ui/Dialog'
import { Status } from '../ui/Status'

export function PermissionMatrix() {
  const [selected, setSelected] = useState(0)
  const [scope, setScope] = useState('')
  const [area, setArea] = useState(0)
  const areas = [{ name: 'Platform', columns: [0, 1, 2, 3, 4] }, { name: 'Finance & identity', columns: [5, 6, 7, 8] }, { name: 'Governance', columns: [9, 10, 11, 12] }]

  return (
    <section className={`${box} p-4 sm:p-5`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h2 className={h2}>Permission matrix</h2><p className="mt-1 text-muted">Inspect a proposed role profile. No permissions are applied.</p></div>
        <label className="w-full max-w-56 font-semibold">Role profile<select className={`${input} mt-1`} value={selected} onChange={event => setSelected(Number(event.target.value))}>{roles.map((role, i) => <option key={role} value={i}>{role}</option>)}</select></label>
      </div>
      <div className="mt-4 hidden lg:block">
        <div className="mb-3 flex flex-wrap gap-2" aria-label="Permission matrix areas">
          {areas.map((item, i) => <button key={item.name} className={i === area ? primary : secondary} aria-pressed={i === area} onClick={() => setArea(i)}>{item.name}</button>)}
        </div>
        <table className="w-full table-fixed text-left">
          <thead className="border-y border-line bg-ivory"><tr><th scope="col" className="w-[24%] p-2">Role</th>{areas[area].columns.map(i => <th scope="col" className="p-2 wrap-break-word" key={i}>{scopes[i]}</th>)}</tr></thead>
          <tbody className="divide-y divide-line">
            {roles.map((role, r) => (
              <tr key={role} className={r === selected ? 'bg-[#f2f5ef]' : ''}>
                <th scope="row" className="p-2">{role}</th>
                {areas[area].columns.map(i => <td className="p-1" key={i}><button className="flex min-h-11 w-full items-center rounded-md px-0.5 text-left hover:bg-ivory" aria-label={`${role}, ${scopes[i]}: ${levels[matrix[r][i]]}`} onClick={() => { setSelected(r); setScope(scopes[i]) }}><Status value={levels[matrix[r][i]]}/></button></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="mt-5 font-bold">{roles[selected]} · scope details</h3>
      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {scopes.map((item, i) => <button className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-line px-3 py-2 text-left hover:bg-ivory" key={item} onClick={() => setScope(item)}><span className="font-semibold">{item}</span><Status value={levels[matrix[selected][i]]}/></button>)}
      </div>
      {scope && <Dialog title={`${scope} access`} close={() => setScope('')}><DetailList data={[['Role profile', roles[selected]], ['Proposed access', levels[matrix[selected][scopes.indexOf(scope)]]], ['Enforcement', 'Backend authorization required']]}/><p className="mt-3 text-muted">Any production change would require an authorized approver, scoped access, and a recorded reason. No self-escalation is available.</p></Dialog>}
    </section>
  )
}
