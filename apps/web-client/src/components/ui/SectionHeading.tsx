import type { ReactNode } from 'react'

export function Eyebrow({ children, inverse = false }: { children: ReactNode; inverse?: boolean }) {
  return <div className={`flex w-fit items-center gap-2.5 text-xs font-bold tracking-[.19em] uppercase ${inverse ? 'text-[#ebd3a0]' : 'text-[#786033]'}`}><span className="h-px w-6 bg-current" />{children}</div>
}

export function SectionHeading({ kicker, title, copy, centered = false }: { kicker: string; title: string; copy?: string; centered?: boolean }) {
  return <div className={centered ? 'mx-auto flex max-w-[760px] flex-col items-center text-center' : 'max-w-[720px]'}>
    <Eyebrow>{kicker}</Eyebrow><h2 className="mt-3 font-editorial text-[clamp(2rem,4.2vw,3.15rem)] leading-[1.12] tracking-[-.045em] text-forest">{title}</h2>
    {copy && <p className="mt-4 max-w-[600px] text-base leading-7 text-muted">{copy}</p>}
  </div>
}
