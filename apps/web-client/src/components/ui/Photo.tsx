import { useState } from 'react'
import { Icon } from './Icon'

type PhotoProps = {
  name: string
  alt: string
  className?: string
  eager?: boolean
}

export function Photo({ name, alt, className = '', eager = false }: PhotoProps) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={alt || 'Event photography unavailable'} className={`grid place-items-center bg-[#234b40] text-champagne ${className}`}><Icon name="spark" size={32} /></div>
    : <img src={`/photos/${name}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} className={`object-cover ${className}`} />
}
