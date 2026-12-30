import { FAQItem } from '../../../components/common/FAQItem'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { faqs } from '../../../data/faqs'
import { sectionSpacing, wrap } from '../../../lib/styles'

export function FAQSection() {
  return <section id="faq" className={`${wrap} ${sectionSpacing} grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-16`}>
    <SectionHeading kicker="GOOD TO KNOW" title="Frequently Asked Questions" copy="Answers to the questions that come up before the planning begins." />
    <div className="border-t border-line">{faqs.map((faq) => <FAQItem key={faq.question} faq={faq} />)}</div>
  </section>
}
