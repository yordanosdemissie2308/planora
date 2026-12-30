import { useRef, useState } from 'react'
import { people } from '../../data/enterprise'
import type { PeopleKey } from '../../data/enterprise'
import { eyebrow, input, primary, secondary } from '../../styles'
import { DetailList } from '../ui/DetailList'
import { Dialog } from '../ui/Dialog'
import { Field } from '../ui/Field'

type WizardProps = { kind: PeopleKey; close: () => void }

export function CreateAccountWizard({ kind, close }: WizardProps) {
  const config = people[kind]
  const [step, setStep] = useState(0)
  const [finished, setFinished] = useState(false)
  const [draft, setDraft] = useState({ name: '', display: '', email: '', phone: '', reference: '', language: 'English', department: config.departments[0], role: config.roles[0], scope: 'Assigned records only', activation: 'After invitation acceptance and MFA', access: [] as string[] })
  const [confirmed, setConfirmed] = useState(false)
  const stepHeading = useRef<HTMLHeadingElement>(null)
  const steps = ['Personal information', 'Account setup', 'Department & role', 'Access control', 'Review & confirm']
  const update = (key: keyof typeof draft, value: string | string[]) => setDraft(prior => ({ ...prior, [key]: value }))
  const move = (number: number) => { setStep(number); requestAnimationFrame(() => stepHeading.current?.focus()) }
  const text = (key: 'name' | 'display' | 'email' | 'phone' | 'reference', type = 'text', required = false) => <input className={input} type={type} required={required} value={draft[key]} maxLength={100} autoComplete="off" onChange={event => update(key, event.target.value)}/>
  const select = (key: 'department' | 'role' | 'language' | 'scope' | 'activation', options: string[]) => <select className={input} value={draft[key]} onChange={event => update(key, event.target.value)}>{options.map(option => <option key={option}>{option}</option>)}</select>

  return (
    <Dialog title={`Create ${config.singular}`} close={close}>
      <p className="rounded-lg border border-line bg-ivory px-3 py-2 text-muted">Interactive preview. Use fictional details only. Nothing is saved or sent.</p>
      {finished
        ? <div className="mt-4 space-y-3" role="status"><h3 className="text-lg font-bold text-forest">Invitation preview complete</h3><p className="text-muted">No account was created, no access was granted, and no invitation was sent. In production, the server must authorize and audit these actions.</p><button className={primary} onClick={close}>Close preview</button></div>
        : (
          <form className="mt-4 space-y-4" onSubmit={event => { event.preventDefault(); if (step < 4) move(step + 1); else if (confirmed) setFinished(true) }}>
            <div className="grid grid-cols-5 gap-1" aria-label={`Step ${step + 1} of five`}>{steps.map((name, i) => <span key={name} className={`h-1.5 rounded-full ${i <= step ? 'bg-forest' : 'bg-line'}`}/>)}</div>
            <div><p className={eyebrow}>Step {step + 1} of 5</p><h3 ref={stepHeading} tabIndex={-1} className="mt-1 text-lg font-bold text-forest">{steps[step]}</h3></div>
            {step === 0 && <div className="grid gap-3 sm:grid-cols-2"><Field label="Full name (required)">{text('name', 'text', true)}</Field><Field label="Display name">{text('display')}</Field><Field label="Email (required)">{text('email', 'email', true)}</Field><Field label="Phone">{text('phone', 'tel')}</Field><Field label="Personnel reference">{text('reference')}</Field><Field label="Preferred language">{select('language', ['English', 'Amharic', 'Oromo'])}</Field></div>}
            {step === 1 && <div className="space-y-3"><Field label="Activation policy">{select('activation', ['After invitation acceptance and MFA', 'Remain inactive pending approval'])}</Field><div className="rounded-lg bg-ivory p-3 text-muted">Email verification and MFA enrollment are pending until the invitee completes the approved onboarding flow. No password is collected or displayed.</div></div>}
            {step === 2 && <div className="space-y-3"><Field label="Department">{select('department', config.departments)}</Field><Field label="Proposed role">{select('role', config.roles)}</Field><Field label="Access scope">{select('scope', ['Assigned records only', 'Department records only', 'Read-only oversight'])}</Field></div>}
            {step === 3 && <fieldset className="space-y-1"><legend className="mb-2 font-bold">Requested permissions</legend>{config.permissions.map(permission => <label key={permission} className="flex min-h-11 items-center gap-2 rounded-lg border border-line px-3"><input type="checkbox" className="size-4 accent-forest" checked={draft.access.includes(permission)} onChange={event => update('access', event.target.checked ? [...draft.access, permission] : draft.access.filter(value => value !== permission))}/>{permission}</label>)}<p className="pt-2 text-muted">{kind === 'office' ? 'The initiator cannot approve their own high-risk action. No financial limits are configured in this preview.' : 'No Super Admin authority or ability to edit your own scope is granted.'}</p></fieldset>}
            {step === 4 && <><DetailList data={[[draft.name, draft.email], ['Display name', draft.display || 'Not provided'], ['Phone', draft.phone || 'Not provided'], ['Personnel reference', draft.reference || 'Not provided'], ['Language', draft.language], ['Department', draft.department], ['Proposed role', draft.role], ['Scope', draft.scope], ['Activation', draft.activation], ['Permissions', draft.access.join(', ') || 'None requested'], ['Audit requirements', 'Creator, timestamp, assigned role, and outcome']]}/><label className="flex min-h-11 items-center gap-2 font-semibold"><input required type="checkbox" className="size-4 shrink-0 accent-forest" checked={confirmed} onChange={event => setConfirmed(event.target.checked)}/>I understand that this is a preview only.</label></>}
            <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-3"><button type="button" className={secondary} onClick={step ? () => move(step - 1) : close}>{step ? 'Back' : 'Cancel'}</button><button className={primary} type="submit">{step < 4 ? 'Continue' : 'Confirm preview'}</button></div>
          </form>
        )}
    </Dialog>
  )
}
