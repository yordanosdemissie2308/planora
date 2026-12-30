import type { Row } from '../types'

export const metrics = [
  { label: 'Registered users', value: 24892, delta: '12.4%', icon: 'users', id: 'users' },
  { label: 'Active organizers', value: 1284, delta: '8.2%', icon: 'badge', id: 'organizers' },
  { label: 'Registered companies', value: 346, delta: '5.1%', icon: 'building', id: 'companies' },
  { label: 'Total events', value: 8562, delta: '16.3%', icon: 'calendar', id: 'events' },
  { label: 'Upcoming events', value: 428, note: 'Scheduled', icon: 'clock', id: 'events', status: 'Upcoming' },
  { label: 'Completed events', value: 7846, note: 'Successfully delivered', icon: 'check', id: 'events', status: 'Completed' },
  { label: 'Service providers', value: 2156, delta: '9.6%', icon: 'brief', id: 'providers' },
  { label: 'Total bookings', value: 6480, delta: '14.8%', icon: 'ticket', id: 'bookings' },
]

export const queues = [
  { title: 'Pending verifications', detail: 'Organizers, companies & providers', count: 12, icon: 'shield', color: 'bg-[#f6efdf] text-[#78571e]', id: 'approvals' },
  { title: 'Open disputes', detail: 'Cases awaiting a response', count: 5, icon: 'message', color: 'bg-[#f7ece8] text-[#914a37]', id: 'support' },
  { title: 'Refund requests', detail: 'Transactions to review', count: 3, icon: 'refund', color: 'bg-[#eaf0ed] text-forest', id: 'refunds' },
]

export const activity = [
  { title: 'New user registration', detail: 'Amelia Brooks joined Planora', time: '12 min ago', status: 'Active', icon: 'users', id: 'users' },
  { title: 'Verification submitted', detail: 'Linden Events submitted a company profile', time: '38 min ago', status: 'Pending', icon: 'shield', id: 'approvals' },
  { title: 'New event created', detail: 'The Spring Edit was added to the calendar', time: '1 hour ago', status: 'Upcoming', icon: 'calendar', id: 'events' },
  { title: 'Booking request received', detail: 'Olive & Oak Catering received a new request', time: '2 hours ago', status: 'Pending', icon: 'ticket', id: 'bookings' },
  { title: 'Payment processed', detail: 'Transaction PL-1048 was completed', time: '3 hours ago', status: 'Completed', icon: 'wallet', id: 'payments' },
  { title: 'New review posted', detail: 'Studio Aster received a five-star review', time: '4 hours ago', status: 'Published', icon: 'star', id: 'reviews' },
  { title: 'Dispute submitted', detail: 'Booking BK-2094 was flagged for review', time: '5 hours ago', status: 'Open', icon: 'message', id: 'support' },
  { title: 'Administrative review logged', detail: 'A listing review was added to the audit log', time: '6 hours ago', status: 'Logged', icon: 'shield', id: 'audit' },
]

const row = (name: string, subtitle: string, category: string, status: string, day: number, note?: string): Row => ({ name, subtitle, category, status, day, note })

export const records: Record<string, Row[]> = {
  users: [row('Amelia Brooks', 'amelia@example.com', 'Client', 'Active', -1), row('Julian Park', 'julian@example.com', 'Organizer', 'Active', -3), row('Samira Ali', 'samira@example.com', 'Provider', 'Pending', -4), row('Daniel Rivera', 'daniel@example.com', 'Client', 'Inactive', -5), row('Nina Patel', 'nina@example.com', 'Client', 'Active', -7), row('Maya Chen', 'maya@example.com', 'Company', 'Active', -8), row('Liam Foster', 'liam@example.com', 'Client', 'Pending', -9)],
  organizers: [row('Studio Aster', 'Editorial & social events', 'Wedding planning', 'Verified', -4, 'Portfolio: garden weddings and private celebrations · Sample rating: 5.0'), row('Julian Park', 'Independent planner', 'Corporate events', 'Pending', -3), row('Nina Patel', 'Independent planner', 'Private events', 'Verified', -7)],
  companies: [row('Linden Events', 'Full-service event production', 'Event production', 'Pending', -1), row('Northline Collective', 'Planning and experience design', 'Corporate events', 'Verified', -5)],
  events: [row('The Spring Edit', 'Planned by Studio Aster', 'Private event', 'Upcoming', 12), row('Northline Leadership Summit', 'Planned by Northline Collective', 'Corporate event', 'Upcoming', 21), row('A Garden Celebration', 'Booking BK-2081', 'Wedding', 'Completed', -10), row('The Makers Dinner', 'Booking BK-2077', 'Private event', 'Completed', -14)],
  marketplace: [row('Seasonal banquet service', 'Olive & Oak Catering', 'Catering', 'Published', -3), row('Botanical styling package', 'Fern & Field', 'Florals', 'Pending', -5)],
  providers: [row('Olive & Oak Catering', 'Seasonal menus and full-service catering', 'Catering', 'Verified', -4), row('Fern & Field', 'Studio floristry and installations', 'Florals', 'Pending', -3)],
  venues: [row('The Glasshouse', 'Capacity: 180 guests', 'Indoor & outdoor', 'Published', -2), row('Juniper Hall', 'Capacity: 320 guests', 'Banquet hall', 'Pending', -6)],
  bookings: [row('BK-2094', 'Olive & Oak Catering', 'Catering', 'Pending', -1), row('BK-2081', 'The Glasshouse', 'Venue reservation', 'Confirmed', -4)],
  quotes: [row('QT-308', 'Booking BK-2094', 'Quote', 'Pending', -2), row('CT-221', 'Booking BK-2081', 'Contract', 'Confirmed', -5)],
  payments: [row('PL-1048', 'Invoice INV-1048 · $4,800.00', 'Booking payment', 'Completed', 0), row('PL-1041', 'Invoice INV-1041 · $1,250.00', 'Booking payment', 'Pending', -2), row('PL-1049', 'Invoice INV-1049 · ETB 18,500', 'Booking payment', 'Failed', 0, 'Sample gateway outcome: no confirmation was received. A production reviewer would check the authorized gateway record before retrying or adjusting the ledger.'), row('PL-1050', 'Invoice INV-1050 · ETB 7,200', 'Booking payment', 'Processing', 0), row('PL-1033', 'Invoice INV-1033 · $960.00', 'Booking payment', 'Partially refunded', -4)],
  approvals: [row('Linden Events', 'Company profile submission', 'Company', 'Pending', 0), row('Julian Park', 'Organizer profile submission', 'Organizer', 'Pending', -3), row('Fern & Field', 'Provider profile submission', 'Provider', 'Pending', -4), row('Studio Aster', 'Organizer profile submission', 'Organizer', 'Verified', -6)],
  support: [row('Case DS-106', 'Booking BK-2094 · Service scope', 'Booking dispute', 'Open', 0), row('Case SP-234', 'Unable to update a listing', 'Support request', 'Open', -1), row('Case RC-014', 'Marketplace listing report', 'Reported content', 'Completed', -6)],
  refunds: [row('RF-018', 'Transaction PL-1033 · $320.00', 'Partial refund', 'Pending', -1), row('RF-015', 'Transaction PL-1028 · $860.00', 'Full refund', 'Completed', -5)],
  commissions: [row('CM-101', 'Booking BK-2081 · $480.00', 'Marketplace fee', 'Completed', -4), row('CM-102', 'Booking BK-2094 · $125.00', 'Marketplace fee', 'Pending', -2)],
  reports: [row('Revenue summary', 'Example reporting period', 'Revenue', 'Available', -1), row('Transaction reconciliation', 'Example transaction summary', 'Transactions', 'Available', -3)],
  reviews: [row('Studio Aster · 5/5', 'Submitted by Amelia Brooks', 'Organizer review', 'Published', 0), row('Olive & Oak · 4/5', 'Submitted by Daniel Rivera', 'Provider review', 'Published', -4)],
  notifications: activity.map(item => row(item.title, item.detail, 'Platform activity', item.status, 0)),
  content: [row('Marketplace guide', 'Help center article', 'Help center', 'Published', -12), row('Organizer onboarding', 'Working draft', 'Platform guide', 'Draft', -3)],
  audit: [row('Listing reviewed', 'Actor: Example administrator', 'Moderation', 'Logged', 0), row('Account permissions reviewed', 'Actor: Example administrator', 'Permissions', 'Logged', -2), row('Sign-in recorded', 'Actor: Example administrator', 'Account access', 'Logged', -4)],
  settings: [row('Olivia Bennett', 'olivia@example.com', 'Administrator profile', 'Active', 0), row('Workspace preferences', 'English (US) · USD', 'Localization', 'Preview', 0), row('Administrator role', 'Illustrative access profile; no permissions are applied.', 'Access settings', 'Preview', 0)],
}

export const chartTabs = [
  { label: 'Revenue', points: [17, 19, 15, 24, 22, 29, 26, 32, 28, 38, 34, 43], step: 12, unit: 1000 },
  { label: 'Users', points: [4, 6, 5, 8, 10, 9, 13, 12, 16, 17, 18, 23], step: 6, unit: 10 },
  { label: 'Events', points: [5, 6, 4, 8, 9, 10, 8, 14, 13, 18, 16, 19], step: 5, unit: 1 },
  { label: 'Bookings', points: [7, 8, 6, 10, 9, 12, 14, 12, 16, 18, 16, 22], step: 6, unit: 1 },
  { label: 'Marketplace', points: [6, 8, 9, 8, 12, 13, 15, 12, 16, 18, 20, 22], step: 6, unit: 1 },
]

export const periods = [{ days: 7, factor: 0.25 }, { days: 30, factor: 1 }, { days: 90, factor: 2.85 }]

export const valuesFor = (tab: typeof chartTabs[number], period: number, previous = false) => tab.points.map((point, i) => Math.round(point * tab.unit * periods[period].factor * (previous ? 0.71 + (i % 3) * 0.045 : 1)))

export const totals = (values: number[]) => values.reduce((sum, value) => sum + value, 0)
