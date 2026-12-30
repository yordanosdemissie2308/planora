import type { Testimonial } from '../../types'
import { Photo } from '../ui/Photo'

type TestimonialCardProps = {
  testimonial: Testimonial
  index: number
  total: number
}

export function TestimonialCard({ testimonial, index, total }: TestimonialCardProps) {
  return <div className="mx-auto mt-7 max-w-3xl rounded-2xl border border-line bg-white p-6 text-center sm:p-9" aria-live="polite"><p className="text-xs font-bold tracking-[.13em] text-[#795c2c] uppercase">Sample testimonial · {index + 1} of {total}</p><blockquote className="mx-auto mt-5 max-w-xl font-editorial text-[clamp(1.35rem,3vw,1.9rem)] leading-snug text-forest">“{testimonial.quote}”</blockquote><div className="mt-5 flex items-center justify-center gap-3"><Photo key={index} name={`client-${index + 1}`} alt="" className="size-12 shrink-0 rounded-full" /><div className="text-left text-sm"><p className="font-bold text-forest">{testimonial.client}</p><p className="text-muted">{testimonial.kind} · {testimonial.studio}</p></div></div></div>
}
