import { useState } from 'react'
import type { PublicNavigation } from '../types/navigation'

export function usePublicNavigation(): PublicNavigation {
  const [mobile, setMobile] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  const closeMenus = () => {
    setMobile(false)
    setServicesOpen(false)
  }

  return {
    mobile,
    servicesOpen,
    setMobile,
    setServicesOpen,
    closeMenus,
    onServicesKeyDown: (event) => {
      if (event.key === 'Escape' && servicesOpen) {
        setServicesOpen(false)
        event.currentTarget.querySelector('button')?.focus()
      }
    },
    onServicesBlur: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false)
    },
    onMobileKeyDown: (event) => {
      if (event.key === 'Escape') {
        setMobile(false)
        document.querySelector<HTMLButtonElement>('[aria-controls="mobile-nav"]')?.focus()
      }
    },
  }
}
