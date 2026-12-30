import { createContext, useContext, useState, type FormEvent, type ReactNode } from 'react'
import { scrollToSection } from '../router'
import { listings } from '../../data/events'
import { emptySearch, organizers } from '../../data/organizers'
import { services } from '../../data/services'
import { testimonials } from '../../data/testimonials'
import { usePublicNavigation } from '../../features/public-navigation/hooks/usePublicNavigation'
import type { PublicNavigation } from '../../features/public-navigation/types/navigation'
import { futureDate } from '../../lib/dates'
import { filterOrganizers } from '../../lib/organizers'
import type { EventListing, Organizer, PlanningDraft, PreviewPanel, SearchQuery } from '../../types'

type PublicPreviewContextValue = {
  navigation: PublicNavigation
  query: SearchQuery
  applied: SearchQuery | null
  setQuery: (query: SearchQuery) => void
  submitSearch: (event: FormEvent<HTMLFormElement>) => void
  clearSearch: () => void
  matches: Organizer[]
  visibleOrganizers: Organizer[]
  allOrganizers: boolean
  toggleAllOrganizers: () => void
  category: string
  setCategory: (category: string) => void
  allServices: boolean
  toggleAllServices: () => void
  eventFilter: string
  setEventFilter: (filter: string) => void
  allEvents: boolean
  toggleAllEvents: () => void
  visibleEvents: EventListing[]
  testimonialIndex: number
  nextTestimonial: (delta: number) => void
  panel: PreviewPanel | null
  notice: string
  draft: PlanningDraft
  closePanel: () => void
  savePanel: (event: FormEvent<HTMLFormElement>) => void
  openPanel: (panel: PreviewPanel) => void
  planning: () => void
  join: (company?: boolean) => void
  login: (fromMobile: boolean) => void
  selectService: (index: number) => void
  openOrganizerProfile: (organizer: Organizer) => void
  openEventDetails: (listing: EventListing) => void
}

const PublicPreviewContext = createContext<PublicPreviewContextValue | null>(null)

export function PublicPreviewProvider({ children }: { children: ReactNode }) {
  const navigation = usePublicNavigation()
  const [query, setQuery] = useState<SearchQuery>(emptySearch)
  const [applied, setApplied] = useState<SearchQuery | null>(null)
  const [category, setCategory] = useState('')
  const [allOrganizers, setAllOrganizers] = useState(false)
  const [allServices, setAllServices] = useState(false)
  const [eventFilter, setEventFilter] = useState('')
  const [allEvents, setAllEvents] = useState(false)
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [panel, setPanel] = useState<PreviewPanel | null>(null)
  const [notice, setNotice] = useState('')
  const [draft, setDraft] = useState<PlanningDraft>({ name: '', value: '', notes: '' })

  const openPanel = (next: PreviewPanel) => {
    setNotice('')
    setPanel(next)
    navigation.closeMenus()
  }

  const planning = () => openPanel({
    title: 'Start planning your event',
    copy: 'Give your event a name and start a brief. This draft stays in this page until you reload.',
    mode: 'plan',
  })

  const join = (company = false) => openPanel({
    title: company ? 'Register your event company' : 'Join as a professional organizer',
    copy: 'Try the first step of creating a marketplace profile. No account is created or information sent in this preview.',
    mode: 'join',
  })

  const login = (fromMobile: boolean) => openPanel({
    title: 'Log in to Occasion',
    copy: fromMobile
      ? 'Account access is not connected in this public homepage preview.'
      : 'Account access is not connected in this public homepage preview. You can still explore sample listings or start a planning draft.',
  })

  const selectService = (index: number) => {
    navigation.closeMenus()
    if (index < 0) {
      setAllServices(true)
      scrollToSection('services')
      return
    }
    const service = services[index]
    openPanel({
      title: service.title,
      copy: `${service.copy} Live provider listings and bookings are not available in this homepage preview.`,
      photo: service.photo,
    })
  }

  const openOrganizerProfile = (organizer: Organizer) => openPanel({
    title: organizer.name,
    copy: `${organizer.blurb} This is a fictional organizer profile.`,
    photo: organizer.photo,
    details: [organizer.city, `${organizer.years} years of illustrative experience`, `Up to ${organizer.max} guests`, organizer.price, organizer.status],
    mode: 'quote',
  })

  const openEventDetails = (event: EventListing) => openPanel({
    title: event.title,
    copy: 'This fictional listing demonstrates how event details appear. Tickets and registration are not available.',
    photo: event.photo,
    details: [event.type, event.city, futureDate(event.days), `Hosted by ${event.host}`],
  })

  const matches = filterOrganizers(organizers, applied, category)
  const visibleOrganizers = allOrganizers || applied || category ? matches : matches.slice(0, 3)
  const visibleEvents = eventFilter
    ? listings.filter((listing) => listing.type === eventFilter)
    : allEvents ? listings : listings.slice(0, 3)

  const clearSearch = () => {
    setQuery(emptySearch)
    setApplied(null)
    setCategory('')
  }

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setApplied({ ...query })
    setCategory('')
    scrollToSection('organizers')
  }

  const toggleAllOrganizers = () => {
    if (allOrganizers || applied || category) {
      clearSearch()
      setAllOrganizers(false)
    } else setAllOrganizers(true)
  }

  const toggleAllServices = () => setAllServices(!allServices)
  const toggleAllEvents = () => {
    setAllEvents(!allEvents)
    setEventFilter('')
  }
  const nextTestimonial = (delta: number) => setTestimonialIndex((current) => (current + delta + testimonials.length) % testimonials.length)

  const savePanel = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (panel?.mode === 'plan') {
      const data = new FormData(event.currentTarget)
      setDraft({
        name: String(data.get('name')),
        value: String(data.get('value')),
        notes: String(data.get('notes')),
      })
      setNotice('Draft saved for this page session.')
    } else {
      setNotice(panel?.mode === 'quote' ? 'Quote request preview complete. Nothing was sent.' : 'Profile preview complete. No account was created.')
    }
  }

  return <PublicPreviewContext.Provider value={{
    navigation,
    query,
    applied,
    setQuery,
    submitSearch,
    clearSearch,
    matches,
    visibleOrganizers,
    allOrganizers,
    toggleAllOrganizers,
    category,
    setCategory,
    allServices,
    toggleAllServices,
    eventFilter,
    setEventFilter,
    allEvents,
    toggleAllEvents,
    visibleEvents,
    testimonialIndex,
    nextTestimonial,
    panel,
    notice,
    draft,
    closePanel: () => setPanel(null),
    savePanel,
    openPanel,
    planning,
    join,
    login,
    selectService,
    openOrganizerProfile,
    openEventDetails,
  }}>
    {children}
  </PublicPreviewContext.Provider>
}

export function usePublicPreview(): PublicPreviewContextValue {
  const context = useContext(PublicPreviewContext)
  if (!context) throw new Error('usePublicPreview must be used within PublicPreviewProvider')
  return context
}
