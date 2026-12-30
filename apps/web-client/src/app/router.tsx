export type SectionId = 'organizers' | 'services' | 'events' | 'how-it-works' | 'planning' | 'professionals' | 'faq'

export function scrollToSection(id: SectionId): void {
  document.getElementById(id)?.scrollIntoView()
}
