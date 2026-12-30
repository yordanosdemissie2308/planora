export type IconName =
  | 'arrow'
  | 'diagonal'
  | 'chevron'
  | 'search'
  | 'pin'
  | 'calendar'
  | 'users'
  | 'spark'
  | 'check'
  | 'shield'
  | 'list'
  | 'chat'
  | 'menu'
  | 'close'
  | 'plus'
  | 'minus'
  | 'venue'
  | 'catering'
  | 'flowers'
  | 'camera'
  | 'music'
  | 'light'
  | 'box'
  | 'car'
  | 'mail'
  | 'lock'
  | 'star'

export type ButtonTone = 'primary' | 'gold' | 'outline' | 'light'

export type NavLink = {
  label: string
  target: string
}

export type ServiceMenuEntry = {
  label: string
  serviceIndex: number
}

export type SocialLink = {
  icon: IconName
  label: string
}

export type FooterColumn = {
  title: string
  items: string[]
}

export type Service = {
  title: string
  copy: string
  icon: IconName
  photo: string
}

export type Organizer = {
  name: string
  initials: string
  category: string
  tags: string
  types: string[]
  years: number
  city: string
  photo: string
  price: string
  max: number
  days: number[]
  status: string
  blurb: string
}

export type SearchQuery = {
  type: string
  city: string
  date: string
  guests: string
}

export type PlanningChoice = {
  icon: IconName
  title: string
  copy: string
  features: string[]
  cta: string
}

export type ProcessStep = {
  icon: IconName
  title: string
  copy: string
}

export type TrustPoint = {
  icon: IconName
  title: string
  copy: string
}

export type EventListing = {
  title: string
  type: string
  city: string
  host: string
  ticket: string
  photo: string
  days: number
}

export type Testimonial = {
  client: string
  kind: string
  studio: string
  quote: string
}

export type FAQ = {
  question: string
  answer: string
}

export type PreviewPanelMode = 'plan' | 'join' | 'quote'

export type PreviewPanel = {
  title: string
  copy: string
  mode?: PreviewPanelMode
  photo?: string
  details?: string[]
}

export type PlanningDraft = {
  name: string
  value: string
  notes: string
}
