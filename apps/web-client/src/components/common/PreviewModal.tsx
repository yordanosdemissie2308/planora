import { useEffect, useRef, type FormEvent } from 'react'
import { field } from '../../lib/styles'
import type { PlanningDraft, PreviewPanel } from '../../types'
import { Button } from '../ui/Button'
import { Eyebrow } from '../ui/SectionHeading'
import { Icon } from '../ui/Icon'
import { IconButton } from '../ui/IconButton'
import { Input } from '../ui/Input'
import { Photo } from '../ui/Photo'

type PreviewModalProps = {
  panel: PreviewPanel
  close: () => void
  notice: string
  draft: PlanningDraft
  defaultCity: string
  onSave: (event: FormEvent<HTMLFormElement>) => void
}

export function PreviewModal({ panel, close, notice, draft, defaultCity, onSave }: PreviewModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => {
      if (dialog?.open) dialog.close()
    }
  }, [])

  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={close} onClick={(event) => { if (event.target === event.currentTarget) close() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-line bg-ivory p-6 text-ink shadow-2xl backdrop:bg-pine/70 sm:p-8">
    <div className="mb-4 flex items-center justify-between gap-2"><Eyebrow>Homepage preview</Eyebrow><IconButton icon="close" onClick={close} className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-forest hover:bg-white" aria-label="Close dialog" autoFocus /></div>
    {panel.photo && <Photo key={panel.photo} name={panel.photo} alt="" className="mb-5 h-40 w-full rounded-lg" />}
    <h2 id="dialog-title" className="font-editorial text-3xl leading-tight text-forest">{panel.title}</h2>
    <p className="mt-3 text-sm leading-6 text-muted">{panel.copy}</p>
    {panel.details && <ul className="mt-4 space-y-2 text-sm text-forest">{panel.details.map((item) => <li className="flex items-center gap-2" key={item}><Icon name="check" size={16} />{item}</li>)}</ul>}
    {panel.mode && <form key={panel.title} onSubmit={onSave} className="mt-5 space-y-3">
      <label className="block text-sm font-bold text-forest">{panel.mode === 'plan' ? 'Event name' : panel.mode === 'join' ? 'Professional or company name' : 'Your name'}<Input className="mt-1" name="name" defaultValue={panel.mode === 'plan' ? draft.name : ''} required /></label>
      <label className="block text-sm font-bold text-forest">{panel.mode === 'plan' ? 'Location' : 'Email address'}<Input className="mt-1" name="value" type={panel.mode === 'plan' ? 'text' : 'email'} defaultValue={panel.mode === 'plan' ? draft.value || defaultCity : ''} required /></label>
      {panel.mode !== 'join' && <label className="block text-sm font-bold text-forest">Event notes<textarea className={`${field} mt-1 py-2`} name="notes" rows={3} defaultValue={panel.mode === 'plan' ? draft.notes : ''} required={panel.mode === 'quote'} /></label>}
      <Button submit>{panel.mode === 'plan' ? 'Save Planning Draft' : panel.mode === 'quote' ? 'Preview Quote Request' : 'Preview Registration'}</Button>
      {notice && <p role="status" className="rounded-md bg-[#e9eee8] p-3 text-sm font-semibold text-forest">{notice}</p>}
    </form>}
  </dialog>
}
