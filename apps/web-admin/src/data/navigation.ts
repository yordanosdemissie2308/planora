import type { Module } from '../types'

const mod = (id: string, label: string, icon: string, description: string): Module => ({ id, label, icon, description })

export const navigation = [
  { title: 'Workspace', items: [
    mod('overview', 'Overview', 'grid', 'Oversee platform governance, verification, and financial operations.'),
    mod('tasks', 'Task center', 'bell', 'Review assigned work, escalations, and operational exceptions.'),
  ] },
  { title: 'Governance', items: [
    mod('staff', 'Staff management', 'users', 'Review staff accounts, scoped permissions, and invitation previews.'),
    mod('admins', 'Admin management', 'badge', 'Review administrator accounts, departments, and access profiles.'),
    mod('roles', 'Roles & permissions', 'settings', 'Inspect proposed module scopes and least-privilege role profiles.'),
    mod('security', 'Security center', 'shield', 'Review sample privileged activity, access events, and security alerts.'),
  ] },
  { title: 'Trust & identity', items: [
    mod('fayda', 'Fayda verification', 'shield', 'Review organizer consent, identity cases, and verification exceptions.'),
    mod('onboarding', 'Organizer onboarding', 'badge', 'Trace sample organizer registrations, applications, and linked identity cases.'),
    mod('approvals', 'Verification & approvals', 'check', 'Review organizer, company, and provider submissions.'),
  ] },
  { title: 'Finance', items: [
    mod('office', 'Payment Office', 'wallet', 'Review financial operations, staff access, and processing queues.'),
    mod('payments', 'Payments & finance', 'wallet', 'Review payment transactions and invoice references.'),
    mod('reconcile', 'Reconciliation', 'chart', 'Review sample settlement differences and independent approval requirements.'),
    mod('refunds', 'Refunds', 'refund', 'Review refund status and linked payment references.'),
    mod('commissions', 'Commissions', 'wallet', 'Review marketplace fees and organizer commission summaries.'),
    mod('reports', 'Financial reports', 'chart', 'Review example financial summaries and reporting periods.'),
  ] },
  { title: 'Platform', items: [
    mod('users', 'Users', 'users', 'Review account status, roles, and registration activity.'),
    mod('organizers', 'Organizers', 'badge', 'Review organizer profiles, portfolios, and verification status.'),
    mod('companies', 'Companies', 'building', 'Explore company profiles, service categories, and ratings.'),
    mod('events', 'Events', 'calendar', 'Review event listings, categories, and their booking relationships.'),
  ] },
  { title: 'Marketplace', items: [
    mod('marketplace', 'Marketplace', 'shop', 'Review marketplace listings and moderation status.'),
    mod('providers', 'Service providers', 'brief', 'Explore provider profiles, services, and verification.'),
    mod('venues', 'Venues', 'pin', 'Review venue listings, capacities, and status.'),
    mod('bookings', 'Bookings', 'ticket', 'Review booking requests, confirmed services, and scheduling.'),
    mod('quotes', 'Quotes & contracts', 'file', 'Review booking quotes and contract status.'),
  ] },
  { title: 'Operations', items: [
    mod('support', 'Disputes & support', 'message', 'Review reported content, support requests, and booking disputes.'),
    mod('reviews', 'Reviews & ratings', 'star', 'Review marketplace feedback and moderation status.'),
  ] },
  { title: 'Administration', items: [
    mod('notifications', 'Notifications', 'bell', 'Review example platform alerts.'),
    mod('content', 'Platform content', 'file', 'Preview the organization of platform content and publication status.'),
    mod('audit', 'Security & audit logs', 'shield', 'Review example administrative activity and security events.'),
    mod('settings', 'Settings & account', 'settings', 'Preview account settings and workspace preferences.'),
    mod('signin', 'Sign-in preview', 'shield', 'Preview the authentication entry point without entering credentials.'),
    mod('states', 'Interface states', 'panel', 'Preview permission denied, empty, loading, error, and integration unavailable states.'),
  ] },
]

export const modules = navigation.flatMap(group => group.items)
