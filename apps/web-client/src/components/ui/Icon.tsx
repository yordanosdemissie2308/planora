import type { IconName } from '../../types'

export const iconPaths: Record<IconName, string> = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M8 6h10v10',
  chevron: 'm6 9 6 6 6-6',
  search: 'm21 21-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  calendar: 'M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3-2v4m8-4v4M3 9h18',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.9M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-3.9a4 4 0 0 1 0 7.8',
  spark: 'M12 2 9.8 9.8 2 12l7.8 2.2L12 22l2.2-7.8L22 12l-7.8-2.2L12 2Z',
  check: 'm5 12 4 4L19 6',
  shield: 'M12 22S4 18 4 11V5l8-3 8 3v6c0 7-8 11-8 11Zm-3-11 2 2 4-4',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.1M4 12h.1M4 18h.1',
  chat: 'M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.8-3.7A8.5 8.5 0 1 1 21 11.5Z M8 11h8m-8 4h5',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm6 6 12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  venue: 'M3 21h18M5 21V9l7-5 7 5v12m-9 0v-6h4v6M3 10l9-7 9 7',
  catering: 'M3 16h18M5 16a7 7 0 0 1 14 0M12 7V5M5 19h14',
  flowers: 'M12 12c-8 2-9-6-4-6 0-5 8-5 8 0 5 0 4 8-4 6Zm0 0v9m0-2c3-4 6-3 6-3m-6 3c-3-4-6-3-6-3',
  camera: 'M3 7h5l2-3h4l2 3h5v13H3V7Zm13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  music: 'M9 18V6l12-3v12m-12 3a3 2 0 1 1-3-2 3 2 0 0 1 3 2Zm12-3a3 2 0 1 1-3-2 3 2 0 0 1 3 2Z',
  light: 'M9 18h6m-5 4h4m-5-7a6 6 0 1 1 6 0v3H9v-3Z',
  box: 'm3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10',
  car: 'M4 16v4m16-4v4M3 16h18v-5l-3-5H6l-3 5v5Zm0-5h18m-14 2h1m8 0h1',
  mail: 'M3 5h18v14H3V5Zm0 1 9 7 9-7',
  lock: 'M5 10h14v11H5V10Zm3 0V7a4 4 0 0 1 8 0v3m-4 4v3',
  star: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9L12 3Z',
}

export function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true"><path d={iconPaths[name]} /></svg>
}

export function BrandMark() {
  return <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0 text-[#9a7737]"><path d="M20 3c5 8 5 13 0 17-5-4-5-9 0-17Zm0 34c-5-8-5-13 0-17 5 4 5 9 0 17ZM3 20c8-5 13-5 17 0-4 5-9 5-17 0Zm34 0c-8 5-13 5-17 0 4-5 9-5 17 0Z" stroke="currentColor" strokeWidth="1.3"/><path d="m9 9 4 4m14 14 4 4m0-22-4 4M13 27l-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
}
