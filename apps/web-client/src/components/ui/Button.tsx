import type { ReactNode } from 'react'
import { baseButton, buttonStyle, textButton } from '../../lib/styles'
import type { ButtonTone } from '../../types'
import { Icon } from './Icon'

type ButtonProps = {
  children: ReactNode
  tone?: ButtonTone
  to?: string
  onClick?: () => void
  arrow?: boolean
  submit?: boolean
  className?: string
}

export function Button({ children, tone = 'primary', to, onClick, arrow = false, submit = false, className = '' }: ButtonProps) {
  const computed = `${baseButton} ${buttonStyle[tone]}${className ? ` ${className}` : ''}`
  const contents = <>{children}{arrow && <Icon name="arrow" size={17} />}</>
  return to ? <a href={to} className={computed}>{contents}</a> : <button type={submit ? 'submit' : 'button'} onClick={onClick} className={computed}>{contents}</button>
}

type TextButtonProps = {
  children: ReactNode
  to?: string
  onClick?: () => void
  className?: string
  ariaLabel?: string
  ariaCurrent?: 'page'
}

export function TextButton({ children, to, onClick, className = '', ariaLabel, ariaCurrent }: TextButtonProps) {
  const computed = className ? `${textButton} ${className}` : textButton
  return to
    ? <a className={computed} href={to} aria-label={ariaLabel} aria-current={ariaCurrent}>{children}</a>
    : <button type="button" onClick={onClick} className={computed} aria-label={ariaLabel}>{children}</button>
}
