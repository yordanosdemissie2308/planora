export type SectionId = 'organizers' | 'services' | 'events' | 'how-it-works' | 'planning' | 'professionals' | 'faq'

export function scrollToSection(id: SectionId): void {
  document.getElementById(id)?.scrollIntoView()
}

export const ORGANIZERS_PATH = '/organizers'

export function isOrganizersPath(pathname: string = window.location.pathname): boolean {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return normalized === ORGANIZERS_PATH
}
