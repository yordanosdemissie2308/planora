import type { ReactNode } from 'react'
import { wrap } from '../../lib/styles'

export function Container({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={className ? `${wrap} ${className}` : wrap}>{children}</div>
}
