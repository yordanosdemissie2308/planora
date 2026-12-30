import type { ReactNode } from 'react'

export function Badge({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`rounded-full bg-ivory px-3 py-1 text-xs font-bold text-forest ${className}`}>{children}</span>
}
