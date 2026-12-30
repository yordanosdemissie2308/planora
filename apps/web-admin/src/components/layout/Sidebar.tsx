import { navigation } from '../../data/navigation'
import type { Go, Module } from '../../types'
import { BrandMark } from '../ui/BrandMark'
import { Avatar } from '../ui/Avatar'
import { Icon } from '../ui/Icon'

type SidebarProps = { page: string; go: Go; collapsed?: boolean }

function SidebarHeader({ collapsed }: { collapsed: boolean }) {
  return (
    <div className={`flex min-h-[84px] items-center gap-3 border-b border-white/12 ${collapsed ? 'justify-center px-2' : 'px-5'}`}>
      <BrandMark/>
      {!collapsed && <div><div className="font-display text-[27px] leading-none font-medium tracking-tight">Planora</div><p className="mt-1.5 text-xs font-semibold tracking-[.14em] text-[#dfca9c] uppercase">Super Admin</p></div>}
    </div>
  )
}

function SidebarItem({ item, page, go, collapsed }: { item: Module; page: string; go: Go; collapsed: boolean }) {
  return (
    <li>
      <button onClick={() => go(item.id)} title={collapsed ? item.label : undefined} aria-label={item.label} aria-current={page === item.id ? 'page' : undefined} className={`flex min-h-11 w-full items-center gap-2.5 rounded-lg border-0 px-2.5 text-left font-medium ${collapsed ? 'justify-center' : ''} ${page === item.id ? 'bg-[#225044] text-white shadow-[inset_3px_0_#C6A76A]' : 'text-[#d9e4dd] hover:bg-white/10 hover:text-white'}`}>
        <span className={page === item.id ? 'text-[#f0d39a]' : 'text-[#c4d7cc]'}><Icon name={item.icon} size={17}/></span>
        {!collapsed && <span className="flex-1">{item.label}</span>}
        {!collapsed && page === item.id && <i className="size-1.5 rounded-full bg-[#e2c487]"/>}
      </button>
    </li>
  )
}

function SidebarNav({ page, go, collapsed }: { page: string; go: Go; collapsed: boolean }) {
  return (
    <nav aria-label="Administration" className={`min-h-0 flex-1 space-y-4 overflow-y-auto py-4 [scrollbar-width:thin] [scrollbar-color:#527067_transparent] ${collapsed ? 'px-2' : 'px-3.5'}`}>
      {navigation.map(group => (
        <div key={group.title}>
          {!collapsed && <p className="mb-1 px-2.5 text-xs font-bold tracking-[.13em] text-[#b8c8be] uppercase">{group.title}</p>}
          <ul className="space-y-0.5">{group.items.map(item => <SidebarItem key={item.id} item={item} page={page} go={go} collapsed={collapsed}/>)}</ul>
        </div>
      ))}
    </nav>
  )
}

function SidebarFooter({ go, collapsed }: { go: Go; collapsed: boolean }) {
  return (
    <div className="border-t border-white/12 p-3">
      <button onClick={() => go('settings')} aria-label="Olivia Bennett, account settings preview" className={`flex min-h-11 w-full items-center gap-2.5 rounded-lg p-1 text-left hover:bg-white/10 ${collapsed ? 'justify-center' : 'px-2'}`}>
        <Avatar/>
        {!collapsed && <><span className="flex-1"><span className="block font-semibold">Olivia Bennett</span><span className="block text-[#c3d1c9]">Super Admin · Demo</span></span><Icon name="more" size={16}/></>}
      </button>
    </div>
  )
}

export function Sidebar({ page, go, collapsed = false }: SidebarProps) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-pine text-white">
      <SidebarHeader collapsed={collapsed}/>
      <SidebarNav page={page} go={go} collapsed={collapsed}/>
      <SidebarFooter go={go} collapsed={collapsed}/>
    </div>
  )
}
