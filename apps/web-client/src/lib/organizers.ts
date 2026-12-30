import type { Organizer, SearchQuery } from '../types'

export function filterOrganizers(organizers: Organizer[], applied: SearchQuery | null, category: string): Organizer[] {
  return organizers.filter((org) => {
    if (category && org.category !== category) return false
    if (!applied) return true
    const day = applied.date ? new Date(`${applied.date}T12:00:00`).getDay() : null
    return (
      (!applied.type || org.types.includes(applied.type)) &&
      (!applied.city.trim() || org.city.toLowerCase().includes(applied.city.trim().toLowerCase())) &&
      (!applied.guests || Number(applied.guests) <= org.max) &&
      (day === null || org.days.includes(day))
    )
  })
}
