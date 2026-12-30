import { iconButton } from '../../styles'
import { Avatar } from '../ui/Avatar'
import { Icon } from '../ui/Icon'

type TopbarProps = {
  pageLabel: string
  collapsed: boolean
  menuOpen: boolean
  onOpenMenu: () => void
  onToggleCollapse: () => void
  onShowSearch: () => void
  onOpenNotifications: () => void
  onOpenProfile: () => void
}

function Breadcrumb({ pageLabel }: { pageLabel: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2">
      <span className="hidden text-muted lg:inline">Workspace</span>
      <span className="hidden text-muted lg:inline"><Icon name="right" size={13}/></span>
      <span aria-current="page" className="font-semibold text-forest">{pageLabel}</span>
    </nav>
  )
}

function TopbarActions({ onShowSearch, onOpenNotifications, onOpenProfile }: Pick<TopbarProps, 'onShowSearch' | 'onOpenNotifications' | 'onOpenProfile'>) {
  return (
    <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">
      <button className={`${iconButton} lg:hidden`} aria-label="Search workspace" onClick={onShowSearch}><Icon name="search"/></button>
      <button className="hidden min-h-11 items-center gap-2 rounded-lg border border-line bg-[#fbfaf6] px-3 text-muted hover:bg-[#f1f1eb] lg:flex xl:w-[225px]" onClick={onShowSearch}>
        <Icon name="search" size={17}/><span className="flex-1 text-left">Search workspace</span><kbd className="hidden rounded border border-line bg-white px-1.5 text-xs xl:inline">⌘ K</kbd>
      </button>
      <button className={`${iconButton} relative`} aria-label="Open sample notifications" aria-haspopup="dialog" onClick={onOpenNotifications}>
        <Icon name="bell"/><i className="absolute top-2.5 right-2.5 size-2 rounded-full border border-white bg-[#a58245]"/>
      </button>
      <span aria-hidden="true" className="mx-1 hidden h-7 w-px bg-line sm:block"/>
      <button className="flex min-h-11 items-center gap-2 rounded-lg px-1 hover:bg-ivory sm:px-2" aria-label="Olivia Bennett, profile menu" aria-haspopup="dialog" onClick={onOpenProfile}>
        <Avatar/><span className="hidden text-left xl:block"><strong className="block leading-tight">Olivia Bennett</strong><span className="text-muted">Administrator</span></span><span className="hidden text-muted sm:inline"><Icon name="down" size={15}/></span>
      </button>
    </div>
  )
}

export function Topbar({ pageLabel, collapsed, menuOpen, onOpenMenu, onToggleCollapse, onShowSearch, onOpenNotifications, onOpenProfile }: TopbarProps) {
  return (
    <header className="sticky top-0 z-10 flex min-h-[66px] items-center justify-between gap-1 border-b border-line bg-white px-3 sm:gap-3 sm:px-6 xl:px-8">
      <div className="flex min-w-0 items-center gap-1 sm:gap-2">
        <button className={`${iconButton} md:hidden`} aria-label="Open navigation" aria-expanded={menuOpen} onClick={onOpenMenu}><Icon name="panel"/></button>
        <button className={`${iconButton} hidden md:inline-flex`} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed} onClick={onToggleCollapse}><Icon name="panel"/></button>
        <Breadcrumb pageLabel={pageLabel}/>
      </div>
      <TopbarActions onShowSearch={onShowSearch} onOpenNotifications={onOpenNotifications} onOpenProfile={onOpenProfile}/>
    </header>
  )
}
