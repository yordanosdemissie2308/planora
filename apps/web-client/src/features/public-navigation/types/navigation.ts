import type { FocusEventHandler, KeyboardEventHandler } from 'react'

export type PublicNavigation = {
  mobile: boolean
  servicesOpen: boolean
  setMobile: (open: boolean) => void
  setServicesOpen: (open: boolean) => void
  closeMenus: () => void
  onServicesKeyDown: KeyboardEventHandler<HTMLDivElement>
  onServicesBlur: FocusEventHandler<HTMLDivElement>
  onMobileKeyDown: KeyboardEventHandler<HTMLElement>
}
