import { BrandWordmark, StatusBadge } from '@planora/web-ui'
import { BRAND } from '@planora/shared-constants'

export function App() {
  return (
    <main style={{ background: 'var(--color-ivory)', minHeight: '100vh', padding: '3rem 1.5rem' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <BrandWordmark />
        <h1 style={{ fontFamily: 'var(--font-editorial)', color: 'var(--color-forest)', marginTop: '1.5rem' }}>
          Super Admin Control Center
        </h1>
        <p style={{ color: 'var(--color-muted)', lineHeight: 1.7 }}>
          {BRAND.tagline} This application is the architectural boundary for platform-wide administration and privileged account management.
        </p>
        <StatusBadge label="Architecture scaffold — no features implemented" tone="warning" />
      </div>
    </main>
  )
}
