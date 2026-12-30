import type { ButtonTone } from '../types'

export const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-[40px]'
export const sectionSpacing = 'py-16 sm:py-22 lg:py-24'
export const baseButton = 'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-md px-5 py-2.5 text-center text-sm font-bold transition-colors'
export const buttonStyle: Record<ButtonTone, string> = {
  primary: 'bg-forest text-white hover:bg-pine',
  gold: 'bg-champagne text-pine hover:bg-[#ddbf83]',
  outline: 'border border-forest/35 text-forest hover:bg-forest/8',
  light: 'border border-white/65 bg-black/15 text-white hover:bg-white/15',
}
export const textButton = 'inline-flex min-h-11 items-center gap-2 text-sm font-bold text-forest hover:underline underline-offset-4'
export const field = 'min-h-11 w-full min-w-0 rounded-md border border-line bg-white px-3 text-sm text-ink placeholder:text-muted'
