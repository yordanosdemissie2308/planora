import type { FAQ } from '../../types'
import { Icon } from '../ui/Icon'

export function FAQItem({ faq }: { faq: FAQ }) {
  return <details className="group border-b border-line"><summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3 text-sm font-bold text-forest [&::-webkit-details-marker]:hidden">{faq.question}<Icon name="plus" size={17} className="group-open:hidden" /><Icon name="minus" size={17} className="hidden group-open:block" /></summary><p className="pb-4 pr-4 text-sm leading-6 text-muted">{faq.answer}</p></details>
}
