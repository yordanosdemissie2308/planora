export type Filters = {
  query: string
  category: string
  type: string
  location: string
  rating: string
  service: string
  language: string
  setting: string
  budget: string
  years: string
  events: string
  capacity: string
  date: string
  verified: boolean
  package: boolean
}

export type Organizer = {
  id: number
  name: string
  initials: string
  image: number
  type: string
  description: string
  verified: boolean
  rate: number
  reviews: number
  city: string
  years: number
  events: number
  price: number
  capacity: number
  available: boolean
  offers: string[]
  hasPackages: boolean
  customPackage: string
  cats: string[]
  languages: string[]
  setting: string
  media: string[]
}

export const bookingDefaults = {
  name: '',
  email: '',
  date: '',
  guests: '',
  location: '',
  category: '',
  service: '',
  package: '',
  budget: '',
  notes: '',
}

export type BookingDetails = typeof bookingDefaults

export type Booking = BookingDetails & {
  ref: string
  id: number
  status: string
}

export type ApplicationStatus = 'Draft' | 'Pending' | 'Approved' | 'Suspended'

export type Application = {
  name: string
  type: string
  city: string
  category: string
  service: string
  years: string
  package: string
  about: string
  media: string
  contactName: string
  email: string
  status: ApplicationStatus
}

export type PackageOption = {
  name: string
  price: number
  tagline: string
  features: string[]
}

export const categories: [string, string][] = [
  ['Weddings', 'rings'],
  ['Birthdays', 'cake'],
  ['Corporate events', 'case'],
  ['Graduations', 'cap'],
  ['Conferences', 'mic'],
  ['Private celebrations', 'gift'],
]

export const cities = ['Addis Ababa', 'Nairobi', 'London', 'Paris', 'Florence', 'Lisbon', 'Dubai', 'New York']

export const services = [
  'Full planning',
  'Partial planning',
  'Day-of coordination',
  'Design & styling',
  'Corporate production',
  'Destination management',
]

export const packages: PackageOption[] = [
  {
    name: 'Essential',
    price: 1800,
    tagline: 'Focused coordination for a clear, well-prepared event plan.',
    features: ['Timeline and vendor checklist', 'Two planning consultations', 'Day-of coordination team'],
  },
  {
    name: 'Signature',
    price: 4200,
    tagline: 'End-to-end planning with styling direction and guest flow.',
    features: ['Concept and design direction', 'Vendor sourcing and management', 'Full-day on-site team', 'Guest arrival coordination'],
  },
  {
    name: 'Bespoke',
    price: 8500,
    tagline: 'Multi-day or destination productions tailored from scratch.',
    features: ['Custom creative concept', 'Multi-day itinerary planning', 'Travel and guest logistics desk', 'Dedicated producer and senior team'],
  },
]

export const filterDefaults: Filters = {
  query: '',
  category: '',
  type: '',
  location: '',
  rating: '',
  service: '',
  language: '',
  setting: '',
  budget: '',
  years: '',
  events: '',
  capacity: '',
  date: '',
  verified: false,
  package: false,
}

export const filterLabels: Record<keyof Filters, string> = {
  query: 'Search',
  category: 'Category',
  type: 'Organizer type',
  location: 'Location',
  rating: 'Minimum rating',
  service: 'Service',
  language: 'Language',
  setting: 'Setting',
  budget: 'Max budget',
  years: 'Min experience (yrs)',
  events: 'Min events',
  capacity: 'Min guest capacity',
  date: 'Event date',
  verified: 'Verified only',
  package: 'Has packages',
}

export const organizers: Organizer[] = [
  {
    id: 1,
    name: 'The Linden Atelier',
    initials: 'LA',
    image: 1,
    type: 'Company',
    description: 'An independent planning studio creating candlelit garden ceremonies, refined tablescapes, and unhurried multi-day celebrations.',
    verified: true,
    rate: 4.9,
    reviews: 86,
    city: 'Florence',
    years: 9,
    events: 140,
    price: 4200,
    capacity: 220,
    available: true,
    offers: ['Full planning', 'Design & styling', 'Destination management'],
    hasPackages: true,
    customPackage: '',
    cats: ['Weddings', 'Private celebrations'],
    languages: ['English', 'French'],
    setting: 'Outdoor',
    media: ['/planora-event-1.webp', '/planora-event-5.webp'],
  },
  {
    id: 2,
    name: 'Maison Aurelia',
    initials: 'MA',
    image: 2,
    type: 'Individual',
    description: 'Boutique milestone dinners and birthday weekends shaped around intimate hosting, seasonal florals, and warm personal detail.',
    verified: true,
    rate: 4.8,
    reviews: 64,
    city: 'Paris',
    years: 7,
    events: 98,
    price: 2800,
    capacity: 160,
    available: false,
    offers: ['Partial planning', 'Design & styling'],
    hasPackages: true,
    customPackage: '',
    cats: ['Birthdays', 'Private celebrations'],
    languages: ['English', 'French'],
    setting: 'Indoor',
    media: ['/planora-event-2.webp', '/planora-event-6.webp'],
  },
  {
    id: 3,
    name: 'Meridian Events Co.',
    initials: 'ME',
    image: 3,
    type: 'Company',
    description: 'Full-service corporate production team for conferences, leadership summits, and brand gatherings with complex logistics.',
    verified: true,
    rate: 4.7,
    reviews: 112,
    city: 'London',
    years: 12,
    events: 230,
    price: 6500,
    capacity: 1000,
    available: true,
    offers: ['Corporate production', 'Full planning'],
    hasPackages: true,
    customPackage: '',
    cats: ['Corporate events', 'Conferences'],
    languages: ['English'],
    setting: 'Indoor',
    media: ['/planora-event-3.webp', '/planora-event-4.webp'],
  },
  {
    id: 4,
    name: 'Studio Assemblé',
    initials: 'SA',
    image: 4,
    type: 'Company',
    description: 'Welcoming exhibitions, academic gatherings, and community conferences coordinated by a detail-minded production crew.',
    verified: false,
    rate: 4.6,
    reviews: 38,
    city: 'Addis Ababa',
    years: 5,
    events: 72,
    price: 1500,
    capacity: 500,
    available: true,
    offers: ['Corporate production', 'Day-of coordination'],
    hasPackages: false,
    customPackage: '',
    cats: ['Conferences', 'Corporate events', 'Graduations'],
    languages: ['English'],
    setting: 'Indoor & Outdoor',
    media: ['/planora-event-4.webp', '/planora-event-3.webp'],
  },
  {
    id: 5,
    name: 'Vesper House Events',
    initials: 'VH',
    image: 5,
    type: 'Company',
    description: 'Destination wedding and private estate specialists planning multi-day guest journeys from welcome dinner to farewell brunch.',
    verified: true,
    rate: 4.9,
    reviews: 91,
    city: 'Lisbon',
    years: 11,
    events: 165,
    price: 7800,
    capacity: 280,
    available: false,
    offers: ['Destination management', 'Full planning', 'Design & styling'],
    hasPackages: true,
    customPackage: '',
    cats: ['Weddings', 'Private celebrations'],
    languages: ['English', 'Spanish', 'French'],
    setting: 'Outdoor',
    media: ['/planora-event-5.webp', '/planora-event-1.webp'],
  },
  {
    id: 6,
    name: 'Gathering Thread',
    initials: 'GT',
    image: 6,
    type: 'Individual',
    description: 'Joyful graduations, family milestones, and cultural celebrations planned with thoughtful rituals and relaxed coordination.',
    verified: true,
    rate: 4.8,
    reviews: 52,
    city: 'Nairobi',
    years: 6,
    events: 84,
    price: 950,
    capacity: 120,
    available: true,
    offers: ['Day-of coordination', 'Design & styling'],
    hasPackages: true,
    customPackage: '',
    cats: ['Graduations', 'Birthdays', 'Private celebrations'],
    languages: ['English', 'French'],
    setting: 'Indoor & Outdoor',
    media: ['/planora-event-6.webp', '/planora-event-2.webp'],
  },
  {
    id: 7,
    name: 'Sol & Sable Events',
    initials: 'SS',
    image: 7,
    type: 'Company',
    description: 'Contemporary galas, rooftop celebrations, and executive evenings pairing bold staging with seamless guest hospitality.',
    verified: true,
    rate: 4.5,
    reviews: 47,
    city: 'Dubai',
    years: 8,
    events: 110,
    price: 5200,
    capacity: 450,
    available: true,
    offers: ['Full planning', 'Corporate production'],
    hasPackages: true,
    customPackage: '',
    cats: ['Private celebrations', 'Corporate events', 'Birthdays'],
    languages: ['English', 'French'],
    setting: 'Indoor & Outdoor',
    media: ['/planora-event-7.webp', '/planora-event-8.webp'],
  },
  {
    id: 8,
    name: 'Casa Brava',
    initials: 'CB',
    image: 8,
    type: 'Individual',
    description: 'Colorful loft dinners, creative launch parties, and intimate ceremonies with an easygoing, collaborative approach.',
    verified: false,
    rate: 4.4,
    reviews: 29,
    city: 'New York',
    years: 4,
    events: 41,
    price: 1200,
    capacity: 90,
    available: false,
    offers: ['Partial planning', 'Day-of coordination'],
    hasPackages: false,
    customPackage: '',
    cats: ['Birthdays', 'Graduations', 'Weddings'],
    languages: ['English', 'Spanish'],
    setting: 'Indoor',
    media: ['/planora-event-8.webp', '/planora-event-7.webp'],
  },
]

export const newApplication: Application = {
  name: '',
  type: 'Individual',
  city: '',
  category: '',
  service: '',
  years: '',
  package: '',
  about: '',
  media: '',
  contactName: '',
  email: '',
  status: 'Draft',
}

export function money(value: number): string {
  return value > 0 ? `$${String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}` : 'Custom quote'
}

export function dateKey(offsetDays = 0): string {
  const date = new Date()
  date.setHours(12, 0, 0, 0)
  date.setDate(date.getDate() + offsetDays)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function availabilityKey(organizerId: number, date: string): string {
  return `${organizerId}:${date}`
}

export function availableOn(o: Organizer, date: string, availability: Record<string, boolean>): boolean {
  if (!date) return true
  if (date < dateKey()) return false
  const key = availabilityKey(o.id, date)
  if (Object.prototype.hasOwnProperty.call(availability, key)) return availability[key]
  if (o.available) return true
  const weekday = new Date(`${date}T12:00:00`).getDay()
  return weekday === 0 || weekday === 5 || weekday === 6
}
