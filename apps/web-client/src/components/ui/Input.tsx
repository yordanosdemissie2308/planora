import type { InputHTMLAttributes } from 'react'
import { field } from '../../lib/styles'

export function Input({ className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={className ? `${field} ${className}` : field} {...props} />
}

export { field }
