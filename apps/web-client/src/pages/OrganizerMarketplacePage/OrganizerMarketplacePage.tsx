import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  Admin,
  BookingForm,
  Dashboard,
  Inbox,
  Onboarding,
  Profile,
  Requests,
} from './WorkspaceViews'
import type { Chat, Report } from './WorkspaceViews'
import {
  availableOn,
  categories,
  cities,
  dateKey,
  filterDefaults,
  filterLabels,
  money,
  newApplication,
  organizers as seedOrganizers,
  packages,
  services,
} from './marketplace'
import type {
  Application,
  Booking,
  BookingDetails,
  Filters,
  Organizer,
} from './marketplace'

export const field = 'min-h-11 w-full min-w-0 rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-muted'
export const panel = 'rounded-2xl border border-line bg-white p-5 shadow-[0_8px_28px_rgba(18,59,50,0.04)] sm:p-6'

const iconPaths: Record<string, string[]> = {
  rings: ['M9 16a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z', 'M15 16a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z'],
  cake: ['M4 21h16M5 21v-7h14v7M7 14V9h10v5M12 9V5m0-2v.5M8 17h.01M12 17h.01M16 17h.01'],
  case: ['M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1ZM8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18'],
  cap: ['m2 9 10-5 10 5-10 5L2 9Zm4 2.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v6'],
  mic: ['M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3ZM5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8'],
  gift: ['M4 11h16v10H4V11Zm-1-5h18v5H3V6Zm9 0v15M12 6c-3 0-4-3-2.5-3.5C11 2 12 6 12 6Zm0 0c3 0 4-3 2.5-3.5C13 2 12 6 12 6Z'],
  search: ['m21 21-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z'],
  pin: ['M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z', 'M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z'],
  calendar: ['M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3-2v4m8-4v4M3 9h18'],
  star: ['m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9L12 3Z'],
  heart: ['M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z'],
  shield: ['M12 22S4 18 4 11V5l8-3 8 3v6c0 7-8 11-8 11Zm-3-11 2 2 4-4'],
  check: ['m5 12 4 4L19 6'],
  chevron: ['m6 9 6 6 6-6'],
  'chevron-up': ['m18 15-6-6-6 6'],
  arrow: ['M4 12h15m-6-6 6 6-6 6'],
  'arrow-left': ['M20 12H5m6-6-6 6 6 6'],
  close: ['m6 6 12 12M18 6 6 18'],
  menu: ['M3 6h18M3 12h18M3 18h18'],
  plus: ['M12 5v14M5 12h14'],
  chat: ['M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.8-3.7A8.5 8.5 0 1 1 21 11.5Z', 'M8 11h8m-8 4h5'],
  bell: ['M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M10 21h4'],
  user: ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z'],
  users: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.9M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z'],
  sliders: ['M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6'],
  eye: ['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z'],
  note: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6ZM14 2v6h6M8 13h8m-8 4h5'],
  clock: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3 2'],
  spark: ['M12 2 9.8 9.8 2 12l7.8 2.2L12 22l2.2-7.8L22 12l-7.8-2.2L12 2Z'],
  scale: ['M12 3v18m-7 0h14M4 7h16M6 7l-3 7h6L6 7Zm12 0-3 7h6l-3-7Z'],
  home: ['M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9Z'],
  mail: ['M3 5h18v14H3V5Zm0 1 9 7 9-7'],
  lock: ['M5 10h14v11H5V10Zm3 0V7a4 4 0 0 1 8 0v3'],
}

export function Icon({ name, size = 20, fill = false, className = '' }: { name: string; size?: number; fill?: boolean; className?: string }) {
  const paths = iconPaths[name] || iconPaths.spark
  return <svg viewBox="0 0 24 24" width={size} height={size} fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">{paths.map((d, index) => <path key={index} d={d}/>)}</svg>
}

export function eventImage(image: number | string): string {
  if (typeof image === 'string' && (image.startsWith('/') || image.startsWith('http') || image.startsWith('data:'))) return image
  return `/planora-event-${image}.webp`
}

export function Photo({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])
  return <div className={`relative overflow-hidden bg-[#e9ece4] ${className}`}>
    {!failed && <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} className="h-full w-full object-cover"/>}
    {failed && <div role="img" aria-label={alt} className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#dce7dd] via-[#eef0e8] to-[#e8decb] p-6 text-center text-forest"><Icon name="spark" size={28}/><span className="font-display text-lg">{alt}</span></div>}
  </div>
}

export function Badge({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-1 rounded-full border border-forest/12 bg-[#edf3ee] px-2.5 py-1 text-xs font-semibold text-forest">{children}</span>
}

export function Button({ children, onClick, variant = 'primary', type = 'button', disabled = false, className = '' }: {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'outline' | 'plain' | 'gold' | 'danger'
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
}) {
  const styles: Record<string, string> = {
    primary: 'bg-forest text-white hover:bg-pine',
    outline: 'border border-forest/30 bg-white text-forest hover:bg-forest/5',
    plain: 'text-forest hover:underline underline-offset-4 px-2',
    gold: 'bg-champagne text-pine hover:bg-[#d8ba7e]',
    danger: 'bg-[#8b2e2e] text-white hover:bg-[#732525]',
  }
  return <button type={type} onClick={onClick} disabled={disabled} className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-center text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}>{children}</button>
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-bold tracking-[0.2em] text-current uppercase">{children}</p>
}

export function Input({ label, value, onChange, type = 'text', placeholder, required = false, min, max, className = '', id }: {
  label?: string
  value: string
  onChange: (value: string) => void
  type?: string
  placeholder?: string
  required?: boolean
  min?: string
  max?: string
  className?: string
  id?: string
}) {
  const input = <input id={id} type={type} value={value} min={min} max={max} required={required} placeholder={placeholder} onChange={event => onChange(event.target.value)} className={field}/>
  if (!label) return input
  return <label className={`grid gap-1.5 text-xs font-bold tracking-wide text-forest uppercase ${className}`}><span>{label}</span>{input}</label>
}

export function Select({ label, value, options, onChange, placeholder, required = false, className = '', id, formatOption }: {
  label?: string
  value: string
  options: string[]
  onChange: (value: string) => void
  placeholder?: string
  required?: boolean
  className?: string
  id?: string
  formatOption?: (option: string) => string
}) {
  const select = <select id={id} value={value} required={required} onChange={event => onChange(event.target.value)} className={field}>
    {placeholder !== undefined && <option value="">{placeholder}</option>}
    {options.map(option => <option key={option} value={option}>{formatOption ? formatOption(option) : option}</option>)}
  </select>
  if (!label) return select
  return <label className={`grid gap-1.5 text-xs font-bold tracking-wide text-forest uppercase ${className}`}><span>{label}</span>{select}</label>
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="rounded-2xl border border-dashed border-line bg-white p-8 text-center sm:p-12">
    <div className="mx-auto mb-3 grid size-12 place-items-center rounded-full bg-[#edf3ee] text-forest"><Icon name="search" size={22}/></div>
    <h3 className="font-display text-2xl text-forest">{title}</h3>
    {children && <div className="mx-auto mt-2 flex max-w-md flex-col items-center gap-4 text-muted">{children}</div>}
  </div>
}

export function Modal({ title, onClose, children, wide = false }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      previous?.focus?.()
    }
  }, [onClose])

  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-5" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <div role="dialog" aria-modal="true" aria-label={title} className={`max-h-[92dvh] w-full ${wide ? 'max-w-5xl' : 'max-w-2xl'} overflow-y-auto rounded-t-2xl bg-ivory shadow-2xl sm:rounded-2xl`}>
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-ivory px-5 py-4 sm:px-6">
        <h2 className="font-display text-xl text-forest sm:text-2xl">{title}</h2>
        <button ref={closeRef} type="button" aria-label="Close dialog" onClick={onClose} className="grid size-10 place-items-center rounded-full border border-line bg-white text-forest hover:bg-forest/5"><Icon name="close" size={18}/></button>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  </div>
}

type OrganizerCardProps = {
  o: Organizer
  saved: boolean
  compared: boolean
  note: string
  onOpen: () => void
  onBook: () => void
  onSave: () => void
  onCompare: () => void
  onNote: () => void
}

function OrganizerCard({ o, saved, compared, note, onOpen, onBook, onSave, onCompare, onNote }: OrganizerCardProps) {
  return <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_28px_rgba(18,59,50,0.04)] transition hover:shadow-[0_12px_32px_rgba(18,59,50,0.09)]">
    <div className="relative">
      <Photo src={eventImage(o.image)} alt={`${o.name} event work`} className="h-52 w-full"/>
      <div className="absolute top-3 left-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-forest shadow-sm">{o.type}</span>
        {o.verified && <span className="inline-flex items-center gap-1 rounded-full bg-forest/95 px-2.5 py-1 text-xs font-bold text-white"><Icon name="shield" size={12}/> Verified</span>}
      </div>
      <button type="button" aria-label={saved ? `Remove ${o.name} from favorites` : `Save ${o.name} to favorites`} aria-pressed={saved} onClick={onSave} className={`absolute top-3 right-3 grid size-10 place-items-center rounded-full shadow-sm transition ${saved ? 'bg-forest text-white' : 'bg-white/95 text-forest hover:bg-white'}`}><Icon name="heart" size={18} fill={saved}/></button>
    </div>
    <div className="flex flex-1 flex-col p-5">
      <div className="flex items-center justify-between gap-2 text-xs text-muted"><span className="flex items-center gap-1"><Icon name="pin" size={13}/>{o.city}</span><span className="flex items-center gap-1 font-bold text-ink"><Icon name="star" size={13} fill className="text-[#b8862e]"/>{o.rate.toFixed(1)} <span className="font-normal text-muted">({o.reviews})</span></span></div>
      <h3 className="mt-2 font-display text-2xl leading-snug text-forest"><button type="button" onClick={onOpen} className="text-left hover:underline underline-offset-4">{o.name}</button></h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{o.description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">{o.cats.slice(0, 2).map(cat => <Badge key={cat}>{cat}</Badge>)}{o.hasPackages && <Badge>Has packages</Badge>}</div>
      {note && <p className="mt-3 rounded-lg bg-[#fbf6e9] px-3 py-2 text-xs text-ink"><strong className="text-forest">Your note:</strong> {note}</p>}
      <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-sm"><div><strong className="font-display text-xl text-forest">{money(o.price)}</strong><span className="block text-xs text-muted">{o.price ? 'starting package' : 'tailored estimate'}</span></div><span className="text-right text-xs text-muted">Up to {o.capacity} guests<br/>{o.years} yrs experience</span></div>
      <div className="mt-4 grid grid-cols-2 gap-2"><Button onClick={onOpen}>View profile</Button><Button variant="outline" onClick={onBook}>Request booking</Button></div>
      <div className="mt-2 flex items-center justify-between text-xs"><button type="button" aria-pressed={compared} onClick={onCompare} className={`inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 font-bold ${compared ? 'bg-forest text-white' : 'text-forest hover:bg-forest/5'}`}><Icon name="scale" size={14}/>{compared ? 'Comparing' : 'Compare'}</button><button type="button" onClick={onNote} aria-label={`Notes for ${o.name}`} className={`inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 font-semibold hover:bg-forest/5 ${note ? 'text-[#8a6220]' : 'text-muted'}`}><Icon name="note" size={14}/>{note ? 'Edit note' : 'Add note'}</button></div>
    </div>
  </article>
}

const initialNotifications = [
  { id: 1, text: 'Welcome to the organizer marketplace prototype. All data stays local to this tab.', read: false },
  { id: 2, text: 'Tip: save favorites or compare up to three organizers side by side.', read: false },
]

function initialsFor(name: string): string {
  return name.split(/\s+/).filter(Boolean).map(part => part[0]).join('').slice(0, 2).toUpperCase() || 'NS'
}

function publishedOrganizer(application: Application): Organizer {
  const selectedPackage = packages.find(pkg => pkg.name === application.package)
  return {
    id: 99,
    name: application.name || 'Newly approved studio',
    initials: initialsFor(application.name),
    image: 6,
    type: application.type || 'Individual',
    description: application.about || 'A newly approved sample studio on the marketplace.',
    verified: false,
    rate: 5,
    reviews: 0,
    city: application.city || cities[0],
    years: Number(application.years) || 0,
    events: 0,
    price: selectedPackage ? selectedPackage.price : 1800,
    capacity: 250,
    available: true,
    offers: application.service ? [application.service] : ['Full planning'],
    hasPackages: Boolean(application.package),
    customPackage: application.package && !selectedPackage ? application.package : '',
    cats: application.category ? [application.category] : ['Private celebrations'],
    languages: ['English'],
    setting: 'Indoor & Outdoor',
    media: application.media && /^(https?:\/\/|\/)/.test(application.media) ? [application.media] : [],
  }
}

export function OrganizerMarketplacePage() {
  const [initialQuery] = useState(() => new URLSearchParams(window.location.search).get('organizer'))
  const [page, setPage] = useState<string>(() => initialQuery ? 'profile' : 'home')
  const [selectedId, setSelectedId] = useState<number>(() => {
    const parsed = Number(initialQuery)
    return initialQuery && Number.isInteger(parsed) && parsed > 0 ? parsed : 1
  })
  const [studioId, setStudioId] = useState<number>(1)
  const [filters, setFilters] = useState<Filters>(filterDefaults)
  const [sort, setSort] = useState('recommended')
  const [visibleCount, setVisibleCount] = useState(6)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [showAllCategories, setShowAllCategories] = useState(false)
  const [customCategories, setCustomCategories] = useState<string[]>([])
  const [savedIds, setSavedIds] = useState<number[]>([])
  const [compareIds, setCompareIds] = useState<number[]>([])
  const [notes, setNotes] = useState<Record<number, string>>({})
  const [noteTarget, setNoteTarget] = useState<Organizer | null>(null)
  const [noteDraft, setNoteDraft] = useState('')
  const [hidden, setHidden] = useState<number[]>([])
  const [overrides, setOverrides] = useState<Record<number, Partial<Organizer>>>({})
  const [availability, setAvailability] = useState<Record<string, boolean>>({})
  const [reviewHidden, setReviewHidden] = useState(false)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [booking, setBooking] = useState<{ o: Organizer; initial: Partial<BookingDetails> } | null>(null)
  const [confirmation, setConfirmation] = useState<Booking | null>(null)
  const [chats, setChats] = useState<Chat[]>([
    { key: '1:welcome', id: 1, ref: '', blocked: false, messages: [{ from: 'organizer', text: 'Hello! Tell us about the occasion you are planning and the atmosphere you have in mind. (Sample local conversation)', at: '09:30' }] },
  ])
  const [selectedChat, setSelectedChat] = useState('1:welcome')
  const [application, setApplication] = useState<Application>(newApplication)
  const [reports, setReports] = useState<Report[]>([])
  const [reportTarget, setReportTarget] = useState<{ subject: string; reason: string } | null>(null)
  const [reportDetails, setReportDetails] = useState('')
  const [reportReason, setReportReason] = useState('Misleading information')
  const [toast, setToast] = useState('')
  const [favoritesOpen, setFavoritesOpen] = useState(false)
  const [compareOpen, setCompareOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [accountOpen, setAccountOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const all: Organizer[] = useMemo(() => {
    const base = application.status === 'Approved' ? [...seedOrganizers, publishedOrganizer(application)] : seedOrganizers
    return base.map(o => ({ ...o, ...(overrides[o.id] || {}) }))
  }, [application, overrides])

  const publicList = useMemo(() => all.filter(o => !hidden.includes(o.id)), [all, hidden])

  const activeFilterCount = (Object.keys(filters) as (keyof Filters)[]).filter(key => filters[key] !== filterDefaults[key]).length
  const allCategoryOptions = useMemo(() => [...categories.map(([label]) => label), ...customCategories], [customCategories])

  const filtered = useMemo(() => {
    const query = filters.query.trim().toLowerCase()
    const list = publicList.filter(o => {
      if (query && ![o.name, o.description, o.city, o.type, ...o.cats, ...o.offers].some(value => value.toLowerCase().includes(query))) return false
      if (filters.category && !o.cats.includes(filters.category) && !o.offers.includes(filters.category)) return false
      if (filters.type && o.type !== filters.type) return false
      if (filters.location && o.city !== filters.location) return false
      if (filters.rating && o.rate < Number(filters.rating)) return false
      if (filters.service && !o.offers.includes(filters.service)) return false
      if (filters.language && !o.languages.includes(filters.language)) return false
      if (filters.setting && o.setting !== filters.setting && o.setting !== 'Indoor & Outdoor') return false
      if (filters.budget && o.price > Number(filters.budget)) return false
      if (filters.years && o.years < Number(filters.years)) return false
      if (filters.events && o.events < Number(filters.events)) return false
      if (filters.capacity && o.capacity < Number(filters.capacity)) return false
      if (filters.date && !availableOn(o, filters.date, availability)) return false
      if (filters.verified && !o.verified) return false
      if (filters.package && !o.hasPackages && !o.customPackage) return false
      return true
    })
    const sorted = [...list]
    if (sort === 'rating') sorted.sort((a, b) => b.rate - a.rate || b.reviews - a.reviews)
    else if (sort === 'price-low') sorted.sort((a, b) => a.price - b.price)
    else if (sort === 'price-high') sorted.sort((a, b) => b.price - a.price)
    else if (sort === 'experience') sorted.sort((a, b) => b.years - a.years)
    else sorted.sort((a, b) => Number(b.verified) - Number(a.verified) || b.rate - a.rate)
    return sorted
  }, [publicList, filters, sort, availability])

  const organizer = all.find(o => o.id === selectedId) || all[0]
  const studio = all.find(o => o.id === studioId) || all[0]
  const catNames = useMemo(() => [...allCategoryOptions], [allCategoryOptions])
  const savedOrganizers = savedIds.map(id => all.find(o => o.id === id)).filter((o): o is Organizer => Boolean(o))
  const compareOrganizers = compareIds.map(id => all.find(o => o.id === id)).filter((o): o is Organizer => Boolean(o))
  const unreadCount = notifications.filter(n => !n.read).length

  function scrollToId(id: string) {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    })
  }

  function syncOrganizerUrl(id: number | null) {
    const url = new URL(window.location.href)
    if (id === null) url.searchParams.delete('organizer')
    else url.searchParams.set('organizer', String(id))
    window.history.replaceState(null, '', url.pathname + url.search + url.hash)
  }

  function go(next: string) {
    setPage(next)
    setAccountOpen(false)
    setMobileMenu(false)
    if (next !== 'profile') syncOrganizerUrl(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function jump(id: string) {
    setAccountOpen(false)
    setMobileMenu(false)
    if (page !== 'home') {
      setPage('home')
      syncOrganizerUrl(null)
    }
    scrollToId(id)
  }

  function openProfile(o: Organizer) {
    setSelectedId(o.id)
    setPage('profile')
    setAccountOpen(false)
    setFavoritesOpen(false)
    setCompareOpen(false)
    syncOrganizerUrl(o.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openBooking(o: Organizer, initial: Partial<BookingDetails> = {}) {
    setBooking({ o, initial })
  }

  function openMessage(o: Organizer, ref = '') {
    const key = `${o.id}:${ref || 'general'}`
    setChats(current => {
      const existing = current.find(c => c.key === key)
      if (existing) return current
      const welcome = ref
        ? `Hello ${o.name}, I would like to discuss my booking request ${ref}.`
        : `Hello ${o.name}, I am interested in planning an event with you.`
      return [...current, { key, id: o.id, ref, blocked: false, messages: [{ from: 'client', text: welcome, at: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) }] }]
    })
    setSelectedChat(key)
    setFavoritesOpen(false)
    setCompareOpen(false)
    setConfirmation(null)
    go('messages')
  }

  function toggleSave(id: number) {
    const exists = savedIds.includes(id)
    setSavedIds(current => exists ? current.filter(item => item !== id) : [...current, id])
    setToast(exists ? 'Removed from favorites.' : 'Saved to your favorites in this tab.')
  }

  function toggleCompare(id: number) {
    if (compareIds.includes(id)) {
      setCompareIds(current => current.filter(item => item !== id))
      return
    }
    if (compareIds.length >= 3) {
      setToast('You can compare up to three organizers at once.')
      return
    }
    setCompareIds(current => [...current, id])
    setToast('Added to comparison.')
  }

  function updateBooking(ref: string, change: Partial<Booking>) {
    setBookings(current => current.map(item => item.ref === ref ? { ...item, ...change } : item))
    setToast('Booking updated')
  }

  function submitBookingForm(data: BookingDetails) {
    if (!booking) return
    const target = booking.o
    const ref = `REQ-${String(1000 + bookings.length + 1)}`
    const next: Booking = { ...data, ref, id: target.id, status: 'Pending' }
    setBookings(current => [next, ...current])
    const key = `${target.id}:${ref}`
    setChats(current => {
      const existing = current.find(c => c.key === key)
      const intro: Chat['messages'][number] = { from: 'client', text: `Booking request ${ref}: ${data.category || 'Event'} on ${data.date || 'date to be agreed'} for ${data.guests || 'flexible'} guests. ${data.notes}`.trim(), at: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) }
      return existing
        ? current.map(c => c.key === key ? { ...c, messages: [...c.messages, intro] } : c)
        : [...current, { key, id: target.id, ref, blocked: false, messages: [intro] }]
    })
    setNotifications(current => [{ id: Date.now(), text: `Booking request ${ref} sent to ${target.name} (sample).`, read: false }, ...current])
    setBooking(null)
    setConfirmation(next)
  }

  function manage(id: number, edit: Partial<Organizer>) {
    setOverrides(current => ({ ...current, [id]: { ...(current[id] || {}), ...edit } }))
  }

  function updateFilter<K extends keyof Filters>(key: K, value: Filters[K]) {
    setFilters(current => ({ ...current, [key]: value }))
    setVisibleCount(6)
  }

  function clearFilters() {
    setFilters(filterDefaults)
    setSort('recommended')
    setVisibleCount(6)
  }

  function chooseCategory(category: string) {
    updateFilter('category', filters.category === category ? '' : category)
    jump('directory')
  }

  function choosePackageBook(o: Organizer) {
    openBooking(o)
  }

  function renderCard(o: Organizer) {
    return <OrganizerCard
      key={o.id}
      o={o}
      saved={savedIds.includes(o.id)}
      compared={compareIds.includes(o.id)}
      note={notes[o.id] || ''}
      onOpen={() => openProfile(o)}
      onBook={() => choosePackageBook(o)}
      onSave={() => toggleSave(o.id)}
      onCompare={() => toggleCompare(o.id)}
      onNote={() => { setNoteTarget(o); setNoteDraft(notes[o.id] || '') }}
    />
  }

  const accountItems: { label: string; action: () => void }[] = [
    { label: 'My booking requests', action: () => go('requests') },
    { label: 'Messages', action: () => go('messages') },
    { label: 'Saved organizers', action: () => { setFavoritesOpen(true); setAccountOpen(false); setMobileMenu(false) } },
    { label: 'Become an Organizer', action: () => go('apply') },
    { label: 'Organizer dashboard', action: () => go('dashboard') },
    { label: 'Admin preview', action: () => go('admin') },
    { label: `Compare organizers (${compareIds.length})`, action: () => { setCompareOpen(true); setAccountOpen(false); setMobileMenu(false) } },
  ]

  const marketplaceNavItems = [
    { label: 'Home', active: page === 'home', action: () => go('home') },
    { label: 'Explore Organizers', active: false, action: () => jump('directory') },
    { label: 'Event Categories', active: false, action: () => jump('categorySection') },
    { label: 'How It Works', active: false, action: () => jump('marketplace-how-it-works') },
  ]

  return <>
    <div className="relative z-20 border-b border-line bg-[#fffefa]">
      <div className="mx-auto flex min-h-[64px] max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-2.5 sm:px-8 xl:px-14">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <a href="/" aria-label="Back to Planora home" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-xs font-bold text-forest hover:bg-forest/5 sm:text-sm"><Icon name="arrow-left" size={15}/><span>Back to Planora</span></a>
          <span className="hidden h-6 w-px bg-line sm:block" aria-hidden="true"/>
          <button type="button" onClick={() => go('home')} className="flex items-baseline gap-2 text-left" aria-label="Occasion organizers marketplace home"><span className="font-editorial text-xl font-semibold text-forest">Occasion.</span><span className="text-xs font-bold tracking-wider text-[#7a5c27] uppercase">Organizers</span></button>
        </div>

        <nav aria-label="Marketplace primary" className="hidden items-center gap-5 xl:flex">
          {marketplaceNavItems.map(item => <button key={item.label} type="button" aria-current={item.active ? 'page' : undefined} onClick={item.action} className={`inline-flex min-h-10 items-center text-sm font-bold text-forest ${item.active ? 'underline underline-offset-8' : 'hover:underline underline-offset-4'}`}>{item.label}</button>)}
        </nav>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button type="button" onClick={() => go('apply')} className="hidden min-h-10 items-center rounded-lg bg-forest px-3.5 text-xs font-bold text-white hover:bg-pine md:inline-flex">Become Organizer</button>
          <button type="button" aria-label="Messages" onClick={() => go('messages')} className={`inline-flex size-10 items-center justify-center rounded-lg border ${page === 'messages' ? 'border-forest bg-forest text-white' : 'border-line bg-white text-forest hover:bg-forest/5'}`}><Icon name="chat" size={18}/></button>
          <button type="button" aria-label={`Notifications${unreadCount ? ` (${unreadCount} unread)` : ''}`} onClick={() => setNotificationsOpen(true)} className="relative inline-flex size-10 items-center justify-center rounded-lg border border-line bg-white text-forest hover:bg-forest/5"><Icon name="bell" size={18}/>{unreadCount > 0 && <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-[#a4712a] text-[10px] font-bold text-white">{unreadCount}</span>}</button>
          <button type="button" aria-label={`Favorites (${savedIds.length})`} onClick={() => setFavoritesOpen(true)} className="relative inline-flex h-10 items-center gap-1.5 rounded-lg border border-line bg-white px-2.5 text-forest hover:bg-forest/5"><Icon name="heart" size={17}/><span className="text-xs font-bold">{savedIds.length}</span></button>

          <div className="relative hidden sm:block" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setAccountOpen(false) }}>
            <button type="button" aria-label="Account menu" aria-expanded={accountOpen} aria-controls="marketplace-account-menu" onClick={() => setAccountOpen(!accountOpen)} onKeyDown={event => { if (event.key === 'Escape') setAccountOpen(false) }} className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-xs font-bold text-forest hover:bg-forest/5"><Icon name="user" size={16}/><span className="hidden lg:inline">Account</span><Icon name={accountOpen ? 'chevron-up' : 'chevron'} size={13}/></button>
            {accountOpen && <div id="marketplace-account-menu" role="menu" aria-label="Account" className="absolute right-0 z-40 mt-2 w-64 overflow-hidden rounded-xl border border-line bg-white py-2 shadow-xl">{accountItems.map(item => <button key={item.label} type="button" role="menuitem" onClick={item.action} className="flex min-h-10 w-full items-center px-4 text-left text-sm font-semibold text-forest hover:bg-ivory">{item.label}</button>)}<a href="/" role="menuitem" onClick={() => setAccountOpen(false)} className="flex min-h-10 w-full items-center border-t border-line px-4 text-sm font-semibold text-forest hover:bg-ivory">Return to Planora home</a></div>}
          </div>

          <button type="button" aria-label={mobileMenu ? 'Close marketplace menu' : 'Open marketplace menu'} aria-expanded={mobileMenu} aria-controls="marketplace-mobile-menu" onClick={() => { setMobileMenu(!mobileMenu); setAccountOpen(false) }} className="grid size-10 place-items-center rounded-lg border border-line bg-white text-forest xl:hidden"><Icon name={mobileMenu ? 'close' : 'menu'} size={19}/></button>
        </div>

        {mobileMenu && <nav id="marketplace-mobile-menu" aria-label="Marketplace mobile menu" className="w-full rounded-xl border border-line bg-white p-3 shadow-lg xl:hidden">
          <div className="grid gap-1 sm:grid-cols-2">
            {marketplaceNavItems.map(item => <button key={item.label} type="button" onClick={item.action} className={`min-h-11 rounded-lg px-3 text-left text-sm font-bold ${item.active ? 'bg-[#edf3ee] text-forest' : 'text-forest hover:bg-ivory'}`}>{item.label}</button>)}
            {accountItems.map(item => <button key={item.label} type="button" onClick={item.action} className="min-h-11 rounded-lg px-3 text-left text-sm font-semibold text-muted hover:bg-ivory">{item.label}</button>)}
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2"><Button variant="outline" onClick={() => go('apply')}>Become Organizer</Button><a href="/" onClick={() => setMobileMenu(false)} className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-bold text-forest"><Icon name="arrow-left" size={15}/> Back to Planora home</a></div>
        </nav>}
      </div>
    </div>

    <div className="min-h-[65vh] bg-ivory">
      {page === 'home' && <>
        <section className="relative overflow-hidden bg-pine text-white">
          <img src="/planora-hero.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35"/>
          <div className="absolute inset-0 bg-gradient-to-r from-pine via-pine/85 to-forest/60"/>
          <div className="relative mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
            <div className="max-w-3xl">
              <div className="text-champagne"><Eyebrow>Event Organizer Marketplace</Eyebrow></div>
              <h1 className="mt-4 font-display text-4xl leading-[1.1] text-white sm:text-5xl lg:text-6xl">Find the people who make your occasion unforgettable.</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">Browse independent planners and production studios, compare packages, check sample availability, and send a booking brief — all in one calm workspace.</p>
            </div>
            <form onSubmit={event => { event.preventDefault(); jump('directory') }} className="mt-9 grid gap-3 rounded-2xl bg-white p-4 text-ink shadow-2xl sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_auto] lg:items-end">
              <Input label="Search organizers" value={filters.query} onChange={value => updateFilter('query', value)} placeholder="Studio name, style, or service"/>
              <Select label="Event category" value={filters.category} options={allCategoryOptions} placeholder="All categories" onChange={value => updateFilter('category', value)}/>
              <Select label="Location" value={filters.location} options={cities} placeholder="All cities" onChange={value => updateFilter('location', value)}/>
              <Button type="submit" className="lg:mb-0.5"><Icon name="search" size={16}/> Search organizers</Button>
            </form>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/80 sm:text-sm"><span className="flex items-center gap-1.5"><Icon name="shield" size={15}/> Verified sample profiles</span><span className="flex items-center gap-1.5"><Icon name="scale" size={15}/> Side-by-side comparison</span><span className="flex items-center gap-1.5"><Icon name="lock" size={15}/>Local-only prototype · no real bookings sent</span></div>
          </div>
        </section>

        <section id="categorySection" aria-labelledby="marketplace-categories-heading" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pt-14 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><div className="text-[#6b5533]"><Eyebrow>Browse by occasion</Eyebrow></div><h2 id="marketplace-categories-heading" className="mt-2 font-display text-3xl text-forest sm:text-4xl">Event categories</h2><p className="mt-2 text-sm text-muted">Pick an occasion to narrow the directory to organizers with matching experience.</p></div>
            <Button variant="outline" onClick={() => setShowAllCategories(!showAllCategories)}>{showAllCategories ? 'Show fewer categories' : 'View all categories'}<Icon name={showAllCategories ? 'chevron-up' : 'chevron'} size={15}/></Button>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">{categories.map(([label, icon]) => {
            const count = publicList.filter(o => o.cats.includes(label)).length
            const active = filters.category === label
            return <button key={label} type="button" aria-pressed={active} onClick={() => chooseCategory(label)} className={`group flex min-h-36 flex-col justify-between rounded-2xl border p-4 text-left transition ${active ? 'border-forest bg-forest text-white' : 'border-line bg-white text-forest hover:border-forest/40 hover:shadow-md'}`}><span className={`grid size-10 place-items-center rounded-xl ${active ? 'bg-white/15 text-white' : 'bg-[#edf3ee] text-forest'}`}><Icon name={icon} size={21}/></span><span><span className="block font-display text-lg leading-snug">{label}</span><span className={`mt-1 block text-xs ${active ? 'text-white/80' : 'text-muted'}`}>{count} organizer{count === 1 ? '' : 's'}</span></span></button>
          })}</div>
          {showAllCategories && <div className="mt-4 rounded-2xl border border-line bg-white p-5">
            <h3 className="text-sm font-bold text-forest">More ways to browse</h3>
            <div className="mt-3 flex flex-wrap gap-2">{services.map(service => <button key={service} type="button" aria-pressed={filters.category === service} onClick={() => chooseCategory(service)} className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold ${filters.category === service ? 'border-forest bg-forest text-white' : 'border-line bg-ivory text-forest hover:bg-forest/5'}`}><Icon name="check" size={14}/>{service}</button>)}{customCategories.map(item => <button key={item} type="button" aria-pressed={filters.category === item} onClick={() => chooseCategory(item)} className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold ${filters.category === item ? 'border-forest bg-forest text-white' : 'border-line bg-ivory text-forest hover:bg-forest/5'}`}><Icon name="spark" size={14}/>{item}</button>)}</div>
            {customCategories.length > 0 && <p className="mt-3 text-xs text-muted">Includes {customCategories.length} custom categor{customCategories.length === 1 ? 'y' : 'ies'} added in Admin preview.</p>}
          </div>}
        </section>

        <section id="directory" aria-labelledby="marketplace-directory-heading" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-14 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><div className="text-[#6b5533]"><Eyebrow>Curated professionals</Eyebrow></div><h2 id="marketplace-directory-heading" className="mt-2 font-display text-3xl text-forest sm:text-4xl">Explore organizers</h2><p role="status" className="mt-2 text-sm text-muted">Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} matching organizers{publicList.length !== all.length ? ` (${all.length - publicList.length} hidden by moderation)` : ''}.</p></div>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" onClick={() => setFiltersOpen(!filtersOpen)} className="!min-h-10"><Icon name="sliders" size={16}/> {filtersOpen ? 'Hide filters' : 'More filters'}{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</Button>
              <div className="w-48"><Select label="Sort organizers" value={sort} onChange={value => setSort(value)} options={['recommended', 'rating', 'price-low', 'price-high', 'experience']}/></div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-line bg-white p-4">
            <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-4">
              <Input label="Keyword" value={filters.query} onChange={value => updateFilter('query', value)} placeholder="Name, service, city…"/>
              <Select label="Category" value={filters.category} options={allCategoryOptions} placeholder="All categories" onChange={value => updateFilter('category', value)}/>
              <Select label="City" value={filters.location} options={cities} placeholder="All locations" onChange={value => updateFilter('location', value)}/>
              <Select label="Minimum rating" value={filters.rating} options={['4.5', '4.7', '4.8', '4.9']} placeholder="Any rating" onChange={value => updateFilter('rating', value)}/>
            </div>
            {filtersOpen && <div className="mt-4 grid gap-3 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-4">
              <Select label={filterLabels.type} value={filters.type} options={['Individual', 'Company']} placeholder="Individual or Company" onChange={value => updateFilter('type', value)}/>
              <Select label={filterLabels.service} value={filters.service} options={services} placeholder="All services" onChange={value => updateFilter('service', value)}/>
              <Select label={filterLabels.language} value={filters.language} options={['English', 'French', 'Spanish']} placeholder="Any language" onChange={value => updateFilter('language', value)}/>
              <Select label={filterLabels.setting} value={filters.setting} options={['Indoor', 'Outdoor']} placeholder="Any setting" onChange={value => updateFilter('setting', value)}/>
              <Input label={filterLabels.budget} type="number" min="0" value={filters.budget} onChange={value => updateFilter('budget', value)} placeholder="e.g. 5000"/>
              <Input label={filterLabels.years} type="number" min="0" value={filters.years} onChange={value => updateFilter('years', value)} placeholder="e.g. 5"/>
              <Input label={filterLabels.events} type="number" min="0" value={filters.events} onChange={value => updateFilter('events', value)} placeholder="e.g. 50"/>
              <Input label={filterLabels.capacity} type="number" min="0" value={filters.capacity} onChange={value => updateFilter('capacity', value)} placeholder="e.g. 150"/>
              <Input label={filterLabels.date} type="date" min={dateKey()} value={filters.date} onChange={value => updateFilter('date', value)}/>
              <label className="flex min-h-11 items-center gap-2 self-end rounded-lg border border-line bg-ivory px-3 text-sm font-semibold text-forest"><input type="checkbox" className="accent-forest" checked={filters.verified} onChange={event => updateFilter('verified', event.target.checked)}/>{filterLabels.verified}</label>
              <label className="flex min-h-11 items-center gap-2 self-end rounded-lg border border-line bg-ivory px-3 text-sm font-semibold text-forest"><input type="checkbox" className="accent-forest" checked={filters.package} onChange={event => updateFilter('package', event.target.checked)}/>{filterLabels.package}</label>
            </div>}
            {(activeFilterCount > 0 || sort !== 'recommended') && <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3">
              {(Object.keys(filters) as (keyof Filters)[]).filter(key => filters[key] !== filterDefaults[key]).map(key => <span key={key} className="inline-flex items-center gap-2 rounded-full bg-[#edf3ee] px-3 py-1.5 text-xs font-semibold text-forest"><span>{filterLabels[key]}: {String(filters[key])}</span><button type="button" aria-label={`Remove ${filterLabels[key]} filter`} onClick={() => updateFilter(key, filterDefaults[key])} className="font-bold">×</button></span>)}
              {sort !== 'recommended' && <span className="rounded-full bg-[#edf3ee] px-3 py-1.5 text-xs font-semibold text-forest">Sorted by {sort}</span>}
              <button type="button" onClick={clearFilters} className="ml-auto inline-flex min-h-9 items-center px-2 text-xs font-bold text-forest hover:underline underline-offset-4">Clear all filters</button>
            </div>}
          </div>

          {filtered.length === 0
            ? <div className="mt-8"><Empty title="No organizers match these filters"><p className="text-sm text-muted">Try widening your budget or removing one of the selected filters.</p><Button onClick={clearFilters}>Clear all filters</Button></Empty></div>
            : <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filtered.slice(0, visibleCount).map(o => renderCard(o))}</div>}

          {visibleCount < filtered.length && <div className="mt-9 flex flex-col items-center gap-2"><Button variant="outline" onClick={() => setVisibleCount(count => count + 6)}>Show more organizers</Button><p className="text-xs text-muted">{filtered.length - visibleCount} more matching {filtered.length - visibleCount === 1 ? 'organizer' : 'organizers'} available</p></div>}
        </section>

        <section id="marketplace-how-it-works" aria-labelledby="marketplace-how-heading" className="border-t border-line bg-white py-14 scroll-mt-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="max-w-2xl"><div className="text-[#6b5533]"><Eyebrow>How it works</Eyebrow></div><h2 id="marketplace-how-heading" className="mt-2 font-display text-3xl text-forest sm:text-4xl">From first idea to confirmed date</h2></div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">{[
              ['01', 'Discover & compare', 'Filter by occasion, city, budget, and style. Save favorites and compare up to three studios side by side.'],
              ['02', 'Share your brief', 'Check sample availability, review packages, or send a structured booking request in a few clicks.'],
              ['03', 'Keep everything in one place', 'Track request statuses and continue the conversation with each studio in your message inbox.'],
            ].map(([number, title, copy]) => <article key={number} className="rounded-2xl bg-ivory p-6"><span className="font-display text-3xl text-champagne">{number}</span><h3 className="mt-3 font-display text-2xl text-forest">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{copy}</p></article>)}</div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-pine p-6 text-white sm:p-8"><div><h3 className="font-display text-2xl">Are you an event organizer?</h3><p className="mt-1 text-sm text-white/80">Try the application flow, admin review preview, and studio dashboard — no account needed.</p></div><Button variant="gold" onClick={() => go('apply')}>Become an Organizer</Button></div>
          </div>
        </section>
      </>}

      {page !== 'home' && <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Button variant="plain" onClick={() => go('home')}><Icon name="arrow-left" size={16}/> Back to marketplace</Button>
          {page === 'profile' && <div className="flex flex-wrap gap-2"><Button variant="outline" onClick={() => { setStudioId(organizer.id); go('dashboard') }}>Manage in studio preview</Button></div>}
        </div>

        {page === 'profile' && organizer && <div>
          <div className="mb-6"><div className="text-[#6b5533]"><Eyebrow>Organizer profile</Eyebrow></div><h1 className="sr-only">{organizer.name}</h1><p className="mt-2 text-sm text-muted">Portfolio, packages, sample availability, and local inquiry tools.</p></div>
          <Profile
            key={organizer.id}
            o={organizer}
            availability={availability}
            reviewHidden={reviewHidden}
            save={() => toggleSave(organizer.id)}
            saved={savedIds.includes(organizer.id)}
            book={initial => openBooking(organizer, initial)}
            message={() => openMessage(organizer)}
            report={() => { setReportTarget({ subject: organizer.name, reason: '' }); setReportReason('Misleading information'); setReportDetails('') }}
            notify={setToast}
          />
          <div className="mt-10 border-t border-line pt-8"><div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-2xl text-forest">Other organizers to explore</h2><Button variant="plain" onClick={() => jump('directory')}>View full directory</Button></div><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{publicList.filter(o => o.id !== organizer.id).slice(0, 3).map(o => renderCard(o))}</div></div>
        </div>}

        {page === 'requests' && <section aria-labelledby="requests-page-heading">
          <div className="mb-6"><div className="text-[#6b5533]"><Eyebrow>Planning tracker</Eyebrow></div><h1 id="requests-page-heading" className="mt-2 font-display text-3xl text-forest sm:text-4xl">Your booking requests</h1><p className="mt-2 text-sm text-muted">Requests and status updates live in this browser tab only.</p></div>
          <Requests bookings={bookings} all={all} update={updateBooking} message={openMessage} browse={() => jump('directory')}/>
        </section>}

        {page === 'messages' && <section aria-labelledby="messages-page-heading">
          <div className="mb-6"><div className="text-[#6b5533]"><Eyebrow>Inbox</Eyebrow></div><h1 id="messages-page-heading" className="mt-2 font-display text-3xl text-forest sm:text-4xl">Messages</h1><p className="mt-2 text-sm text-muted">Local conversations linked to organizers and booking references.</p></div>
          <Inbox all={all} chats={chats} setChats={setChats} selected={selectedChat} select={setSelectedChat} browse={() => jump('directory')} report={subject => { setReportTarget({ subject, reason: '' }); setReportReason('Inappropriate behavior'); setReportDetails('') }}/>
        </section>}

        {page === 'apply' && <section aria-labelledby="apply-page-heading">
          <div className="mb-6"><div className="text-[#6b5533]"><Eyebrow>For event professionals</Eyebrow></div><h1 id="apply-page-heading" className="mt-2 font-display text-3xl text-forest sm:text-4xl">Become an Organizer</h1><p className="mt-2 text-sm text-muted">Create a sample organizer profile and experience the review flow locally.</p></div>
          <Onboarding application={application} setApplication={setApplication} categories={catNames} notify={setToast} dashboard={() => { setStudioId(application.status === 'Approved' ? 99 : 1); go('dashboard') }}/>
        </section>}

        {page === 'dashboard' && <section aria-labelledby="dashboard-page-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div><div className="text-[#6b5533]"><Eyebrow>Studio workspace</Eyebrow></div><h1 id="dashboard-page-heading" className="mt-2 font-display text-3xl text-forest sm:text-4xl">Organizer dashboard</h1><p className="mt-2 text-sm text-muted">Preview how a studio manages requests, availability, and its public listing.</p></div>
            <div className="w-full max-w-xs"><Select label="Preview studio workspace" value={String(studio.id)} options={all.map(o => String(o.id))} onChange={value => setStudioId(Number(value))} formatOption={option => `${all.find(o => String(o.id) === option)?.name || option}`}/></div>
          </div>
          <Dashboard key={studio.id} me={studio} bookings={bookings} all={all} update={updateBooking} message={openMessage} browse={() => jump('directory')} availability={availability} setAvailability={setAvailability} application={application} go={go} chats={chats} setChats={setChats} manage={manage} notify={setToast}/>
        </section>}

        {page === 'admin' && <section aria-labelledby="admin-page-heading">
          <div className="mb-6"><div className="text-[#6b5533]"><Eyebrow>Moderation preview</Eyebrow></div><h1 id="admin-page-heading" className="mt-2 font-display text-3xl text-forest sm:text-4xl">Admin preview</h1><p className="mt-2 text-sm text-muted">Review applications, moderate sample listings and reports, and test category controls.</p></div>
          <Admin application={application} setApplication={setApplication} all={all} hidden={hidden} setHidden={setHidden} bookings={bookings} reports={reports} setReports={setReports} categories={catNames} customCategories={customCategories} setCustomCategories={setCustomCategories} reviewHidden={reviewHidden} setReviewHidden={setReviewHidden}/>
        </section>}
      </div>}
    </div>

    <div className="border-t border-line bg-white py-4 text-center text-xs text-muted">Marketplace prototype · profiles, availability, bookings, and messages are illustrative and stored only in this browser tab.</div>

    {compareIds.length > 0 && <button type="button" onClick={() => setCompareOpen(true)} className="fixed right-4 bottom-20 z-30 inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm font-bold text-white shadow-xl hover:bg-pine sm:bottom-6"><Icon name="scale" size={17}/> Compare ({compareIds.length})</button>}

    <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-white py-1 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] sm:hidden">
      {[
        { label: 'Explore', icon: 'search', action: () => jump('directory') },
        { label: 'Requests', icon: 'calendar', action: () => go('requests') },
        { label: 'Messages', icon: 'chat', action: () => go('messages') },
        { label: 'Saved', icon: 'heart', action: () => setFavoritesOpen(true) },
      ].map(item => <button key={item.label} type="button" onClick={item.action} className={`flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${(item.label === 'Requests' && page === 'requests') || (item.label === 'Messages' && page === 'messages') ? 'text-forest' : 'text-muted'}`}><Icon name={item.icon} size={18}/>{item.label}</button>)}
    </nav>

    {toast && <div role="status" aria-live="polite" className="fixed bottom-36 left-4 right-4 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-xl bg-pine px-4 py-3 text-sm font-semibold text-white shadow-2xl sm:bottom-6 sm:left-auto sm:right-6 sm:mx-0"><span>{toast}</span><button type="button" aria-label="Dismiss notification" onClick={() => setToast('')} className="text-white/80 hover:text-white"><Icon name="close" size={16}/></button></div>}

    {booking && <Modal title={`Request booking · ${booking.o.name}`} onClose={() => setBooking(null)} wide>
      <BookingForm organizer={booking.o} initial={booking.initial} categories={catNames} availability={availability} submit={submitBookingForm}/>
    </Modal>}

    {confirmation && <Modal title="Booking request saved" onClose={() => setConfirmation(null)}>
      <div className="grid gap-4">
        <div className="rounded-xl bg-[#edf3ee] p-5"><p className="text-xs font-bold tracking-wider text-forest uppercase">Reference number</p><p className="mt-1 font-display text-3xl text-forest">{confirmation.ref}</p><p className="mt-2 text-sm text-muted">Sent to organizer #{confirmation.id} in this local preview. Status: <strong className="text-forest">{confirmation.status}</strong>.</p></div>
        <p className="text-sm text-muted">This is a prototype confirmation — nothing was emailed or sent to an external service. You can track the request, try the studio response in the dashboard, or message the organizer.</p>
        <div className="flex flex-wrap gap-2"><Button onClick={() => { setConfirmation(null); go('requests') }}>Track request</Button><Button variant="outline" onClick={() => { const target = all.find(o => o.id === confirmation.id) || organizer; setConfirmation(null); openMessage(target, confirmation.ref) }}>Message organizer</Button><Button variant="plain" onClick={() => setConfirmation(null)}>Done</Button></div>
      </div>
    </Modal>}

    {favoritesOpen && <Modal title={`Saved organizers (${savedOrganizers.length})`} onClose={() => setFavoritesOpen(false)}>
      {savedOrganizers.length
        ? <div className="grid gap-3">{savedOrganizers.map(o => <div key={o.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white p-3"><div className="flex items-center gap-3"><Photo src={eventImage(o.image)} alt="" className="size-14 rounded-lg"/><div><h3 className="font-display text-lg text-forest">{o.name}</h3><p className="text-xs text-muted">{o.city} · {money(o.price)}</p></div></div><div className="flex flex-wrap gap-2"><Button variant="outline" onClick={() => openProfile(o)}>View profile</Button><Button variant="plain" onClick={() => toggleSave(o.id)}>Remove</Button></div></div>)}</div>
        : <Empty title="No saved organizers yet"><p className="text-sm text-muted">Use the heart button on any organizer card to keep a shortlist here.</p><Button onClick={() => { setFavoritesOpen(false); jump('directory') }}>Browse organizers</Button></Empty>}
    </Modal>}

    {compareOpen && <Modal title={`Compare organizers (${compareOrganizers.length})`} onClose={() => setCompareOpen(false)} wide>
      {compareOrganizers.length
        ? <div className="grid gap-4">
          <div className="overflow-x-auto"><table className="w-full min-w-[560px] border-collapse text-left text-sm"><thead><tr><th className="p-3 text-xs text-muted uppercase">Feature</th>{compareOrganizers.map(o => <th key={o.id} className="min-w-44 p-3"><div className="font-display text-lg text-forest">{o.name}</div><button type="button" onClick={() => toggleCompare(o.id)} className="mt-1 text-xs font-semibold text-muted hover:underline">Remove</button></th>)}</tr></thead><tbody className="divide-y divide-line">
            {([
              ['City', (o: Organizer) => o.city],
              ['Starting price', (o: Organizer) => money(o.price)],
              ['Rating', (o: Organizer) => `${o.rate.toFixed(1)} (${o.reviews} reviews)`],
              ['Experience', (o: Organizer) => `${o.years} years · ${o.events} events`],
              ['Guest capacity', (o: Organizer) => `Up to ${o.capacity}`],
              ['Packages', (o: Organizer) => (o.hasPackages || o.customPackage) ? 'Available' : 'Custom quote only'],
              ['Languages', (o: Organizer) => o.languages.join(', ')],
              ['Verified', (o: Organizer) => o.verified ? 'Yes' : 'Not yet verified'],
            ] as [string, (o: Organizer) => string][]).map(([label, value]) => <tr key={label}><th scope="row" className="bg-white p-3 text-xs font-bold text-muted uppercase">{label}</th>{compareOrganizers.map(o => <td key={o.id} className="p-3 font-semibold text-ink">{value(o)}</td>)}</tr>)}
            <tr><td className="p-3"/><>{compareOrganizers.map(o => <td key={o.id} className="p-3"><Button onClick={() => openProfile(o)}>View profile</Button></td>)}</></tr>
          </tbody></table></div>
          {compareOrganizers.length < 2 && <p className="text-sm text-muted">Add at least two organizers for a side-by-side comparison.</p>}
          <div className="flex justify-between"><Button variant="plain" onClick={() => setCompareIds([])}>Clear comparison</Button><Button variant="outline" onClick={() => { setCompareOpen(false); jump('directory') }}>Add more organizers</Button></div>
        </div>
        : <Empty title="Your comparison list is empty"><p className="text-sm text-muted">Select Compare on up to three organizer cards to see them side by side.</p><Button onClick={() => { setCompareOpen(false); jump('directory') }}>Browse organizers</Button></Empty>}
    </Modal>}

    {notificationsOpen && <Modal title="Notifications" onClose={() => setNotificationsOpen(false)}>
      <div className="grid gap-3">
        <div className="flex justify-end"><Button variant="plain" onClick={() => setNotifications(current => current.map(n => ({ ...n, read: true })))}>Mark all as read</Button></div>
        <ul className="grid gap-2">{notifications.map(item => <li key={item.id} className={`rounded-xl border p-4 text-sm ${item.read ? 'border-line bg-white text-muted' : 'border-forest/20 bg-[#edf3ee] font-semibold text-forest'}`}>{item.text}</li>)}</ul>
      </div>
    </Modal>}

    {noteTarget && <Modal title={`Private notes · ${noteTarget.name}`} onClose={() => setNoteTarget(null)}>
      <div className="grid gap-4">
        <p className="text-sm text-muted">Keep personal reminders about this organizer. Notes stay only in this tab.</p>
        <label className="grid gap-1.5 text-sm font-bold text-forest">Your note<textarea value={noteDraft} onChange={event => setNoteDraft(event.target.value)} rows={5} className={`${field} py-2`} placeholder="Questions to ask, preferred style, budget thoughts…"/></label>
        <div className="flex flex-wrap justify-between gap-2"><Button variant="plain" onClick={() => { setNotes(current => { const next = { ...current }; delete next[noteTarget.id]; return next }); setNoteTarget(null); setToast('Note removed.') }}>Delete note</Button><div className="flex gap-2"><Button variant="outline" onClick={() => setNoteTarget(null)}>Cancel</Button><Button onClick={() => { const value = noteDraft.trim(); setNotes(current => value ? { ...current, [noteTarget.id]: value } : Object.fromEntries(Object.entries(current).filter(([key]) => Number(key) !== noteTarget.id))); setNoteTarget(null); setToast('Note saved in this tab.') }}>Save note</Button></div></div>
      </div>
    </Modal>}

    {reportTarget && <Modal title={`Report ${reportTarget.subject}`} onClose={() => setReportTarget(null)}>
      <form onSubmit={event => {
        event.preventDefault()
        const subject = reportTarget.subject
        setReports(current => [{ id: Date.now(), subject, reason: `${reportReason}${reportDetails.trim() ? ` — ${reportDetails.trim()}` : ''}`, status: 'Open' }, ...current])
        setReportTarget(null)
        setToast('Report submitted to the sample moderation queue.')
      }} className="grid gap-4">
        <Select label="Reason" value={reportReason} options={['Misleading information', 'Poor communication', 'Inappropriate behavior', 'Spam or duplicate listing', 'Other']} onChange={setReportReason}/>
        <label className="grid gap-1.5 text-sm font-bold text-forest">Details (optional)<textarea value={reportDetails} onChange={event => setReportDetails(event.target.value)} rows={4} className={`${field} py-2`} placeholder="Share context for the moderation team…"/></label>
        <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setReportTarget(null)}>Cancel</Button><Button type="submit">Submit report</Button></div>
      </form>
    </Modal>}
  </>
}

export default OrganizerMarketplacePage
