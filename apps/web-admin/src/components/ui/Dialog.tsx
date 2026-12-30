import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { iconButton, titleClass } from '../../styles'
import { Icon } from './Icon'

type DialogProps = { title: string; close: () => void; children: ReactNode }

export function Dialog({ title, close, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const el = ref.current; el?.showModal(); return () => { el?.close() } }, [])
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={event => { event.preventDefault(); close() }} onClick={event => { if (event.target === event.currentTarget) close() }} className="m-auto max-h-[85dvh] w-[min(92vw,520px)] rounded-2xl border border-line bg-white p-0 text-ink shadow-xl backdrop:bg-pine/45">
    <div className="p-5 sm:p-6"><div className="mb-4 flex items-center justify-between gap-3"><h2 id="dialog-title" className={titleClass}>{title}</h2><button className={iconButton} onClick={close} aria-label="Close dialog"><Icon name="x"/></button></div>{children}</div>
  </dialog>
}
