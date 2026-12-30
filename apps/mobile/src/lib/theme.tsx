import { createContext, useContext, type ReactNode } from 'react'
import { brandColors } from '@planora/design-tokens'
import type { Role } from '@planora/shared-types'

export const colors = {
  forest: brandColors.forestGreen,
  pine: brandColors.pineGreen,
  gold: brandColors.champagneGold,
  ivory: brandColors.ivory,
  muted: brandColors.muted,
}

type SessionState = {
  activeRole: Role | null
  availableRoles: Role[]
  switchRole: (role: Role) => void
}

const SessionContext = createContext<SessionState>({
  activeRole: null,
  availableRoles: [],
  switchRole: () => undefined,
})

export function ThemeProvider({ children }: { children: ReactNode }) {
  return <SessionContext.Provider value={{ activeRole: null, availableRoles: [], switchRole: () => undefined }}>
    {children}
  </SessionContext.Provider>
}

export function useSession() {
  return useContext(SessionContext)
}
