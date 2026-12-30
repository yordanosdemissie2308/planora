import type { NavLink, ServiceMenuEntry, SocialLink, FooterColumn } from '../types'

export const primaryNav: NavLink[] = [
  { label: 'Explore Events', target: '#events' },
  { label: 'Find Organizers', target: '#organizers' },
  { label: 'How It Works', target: '#how-it-works' },
]

export const organizerNav: NavLink = { label: 'Become an Organizer', target: '#professionals' }

export const marketplaceNav: NavLink = { label: 'Event Organizers', target: '/organizers' }

export const serviceMenu: ServiceMenuEntry[] = [
  { label: 'Venues', serviceIndex: 0 },
  { label: 'Catering', serviceIndex: 1 },
  { label: 'Decoration', serviceIndex: 2 },
  { label: 'Photography & Videography', serviceIndex: 3 },
  { label: 'Entertainment', serviceIndex: 4 },
  { label: 'Equipment & Rentals', serviceIndex: 6 },
  { label: 'Other Event Services', serviceIndex: -1 },
]

export const socialLinks: SocialLink[] = [
  { icon: 'camera', label: 'Instagram' },
  { icon: 'users', label: 'LinkedIn' },
  { icon: 'spark', label: 'Pinterest' },
]

export const footerColumns: FooterColumn[] = [
  { title: 'Discover', items: ['Explore Events', 'Find Organizers', 'Event Services', 'Venues'] },
  { title: 'For Professionals', items: ['Become an Organizer', 'Register Your Company', 'List Your Services'] },
  { title: 'Support', items: ['Help Center', 'Contact Us', 'FAQs', 'Report a Problem'] },
  { title: 'Legal', items: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Community Guidelines'] },
]

export const footerTargets: Record<string, string> = {
  'Explore Events': '#events',
  'Find Organizers': '#organizers',
  'Event Services': '#services',
  'Become an Organizer': '#professionals',
  FAQs: '#faq',
}
