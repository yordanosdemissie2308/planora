import type { ReactNode } from 'react'
import { brandColors, brandTypography } from '@planora/design-tokens'
import { BRAND } from '@planora/shared-constants'

export function BrandWordmark({ fontSize = 22 }: { fontSize?: number }) {
  return (
    <span style={{ color: brandColors.forestGreen, fontFamily: brandTypography.editorial, fontSize, fontWeight: 600 }}>
      {BRAND.name}
    </span>
  )
}

export function StatusBadge({ label, tone = 'neutral' }: { label: string; tone?: 'neutral' | 'success' | 'warning' | 'danger' }) {
  const tones = {
    neutral: { background: '#EDEAE1', color: brandColors.forestGreen },
    success: { background: '#E3EFE6', color: '#1B5E3F' },
    warning: { background: '#F7EDD6', color: '#7A5715' },
    danger: { background: '#F7E4E1', color: '#8A2E24' },
  }
  return (
    <span
      style={{
        ...tones[tone],
        display: 'inline-block',
        borderRadius: '9999px',
        fontSize: 12,
        fontWeight: 600,
        padding: '4px 10px',
      }}
    >
      {label as ReactNode}
    </span>
  )
}
