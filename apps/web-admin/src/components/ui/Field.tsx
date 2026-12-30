import type { ReactNode } from 'react'

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block min-w-0 space-y-1 font-semibold text-forest"><span className="block">{label}</span>{children}</label>
}
