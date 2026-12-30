import type { FocusEventHandler, KeyboardEventHandler } from 'react'
import { Icon } from '../../../components/ui/Icon'
import { serviceMenu } from '../../../data/navigation'
import { textButton } from '../../../lib/styles'

type ServicesDropdownProps = {
  open: boolean
  onToggle: () => void
  onSelect: (serviceIndex: number) => void
  onKeyDown: KeyboardEventHandler<HTMLDivElement>
  onBlur: FocusEventHandler<HTMLDivElement>
}

export function ServicesDropdown({ open, onToggle, onSelect, onKeyDown, onBlur }: ServicesDropdownProps) {
  return <div className="relative" onKeyDown={onKeyDown} onBlur={onBlur}>
    <button className={textButton} onClick={onToggle} aria-expanded={open} aria-controls="services-menu">Services <Icon name="chevron" size={15} /></button>
    {open && <div id="services-menu" className="absolute top-full left-0 w-65 rounded-xl border border-line bg-white p-2 shadow-xl">{serviceMenu.map((item) => <button key={item.label} className="block min-h-11 w-full rounded-md px-3 text-left text-sm text-forest hover:bg-ivory" onClick={() => onSelect(item.serviceIndex)}>{item.label}</button>)}</div>}
  </div>
}
