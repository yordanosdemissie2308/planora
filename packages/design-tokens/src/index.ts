export const brandColors = {
  forestGreen: '#123B32',
  pineGreen: '#0D2C25',
  champagneGold: '#C6A76A',
  ivory: '#FAF8F3',
  ink: '#202622',
  muted: '#565F58',
  line: '#E7E2D7',
} as const

export const brandTypography = {
  sans: "'DM Sans', sans-serif",
  editorial: "'Playfair Display', Georgia, serif",
} as const

export const brandSpacing = {
  pageMaxWidth: '1200px',
  sectionGap: '5rem',
  radiusCard: '1rem',
} as const

export const designTokens = {
  colors: brandColors,
  typography: brandTypography,
  spacing: brandSpacing,
} as const

export type BrandColor = keyof typeof brandColors
