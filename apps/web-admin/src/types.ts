export type Go = (id: string, status?: string) => void

export type Module = { id: string; label: string; icon: string; description: string }

export type Row = { name: string; subtitle: string; category: string; status: string; day: number; note?: string }

export type Entry = { id: string; name: string; area: string; status: string; owner: string; age: number; details: [string, string][]; note: string }

export type Panel = 'search' | 'notifications' | 'profile' | 'menu' | null

export type EnterprisePageProps = { filter: string; go: Go }
