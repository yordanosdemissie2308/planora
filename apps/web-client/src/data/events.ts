import type { EventListing } from '../types'

export const eventFilters = ['Conferences', 'Concerts', 'Exhibitions', 'Workshops', 'Cultural Events', 'Celebrations']

export const listings: EventListing[] = [
  { title: 'The Design Gathering', type: 'Exhibitions', city: 'Copenhagen, Denmark', host: 'Studio Assemblé', ticket: 'Registration preview', photo: 'exhibition', days: 21 },
  { title: 'After Hours: Live Sessions', type: 'Concerts', city: 'London, UK', host: 'Candlewick Sessions', ticket: 'Ticket preview', photo: 'music', days: 30 },
  { title: 'The Future of Gatherings', type: 'Conferences', city: 'New York, US', host: 'Meridian Events Co.', ticket: 'Registration preview', photo: 'conference', days: 38 },
  { title: 'The Art of Tablescaping', type: 'Workshops', city: 'Paris, France', host: 'Maison Aurelia', ticket: 'Registration preview', photo: 'flowers', days: 47 },
  { title: 'A Night of Living Traditions', type: 'Cultural Events', city: 'Toronto, Canada', host: 'Gathering Thread', ticket: 'Ticket preview', photo: 'venue', days: 56 },
  { title: 'A Summer Table', type: 'Celebrations', city: 'Florence, Italy', host: 'Vesper House Events', ticket: 'Invitation preview', photo: 'celebration', days: 63 },
]
