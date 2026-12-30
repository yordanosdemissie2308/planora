import type { ButtonHTMLAttributes } from 'react'
import type { IconName } from '../../types'
import { Icon } from './Icon'

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: IconName
  iconSize?: number
  iconClassName?: string
}

export function IconButton({ icon, iconSize, iconClassName, className = '', type = 'button', ...props }: IconButtonProps) {
  return <button type={type} className={className} {...props}><Icon name={icon} size={iconSize} className={iconClassName} /></button>
}
