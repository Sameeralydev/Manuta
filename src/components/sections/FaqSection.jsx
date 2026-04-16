import { faqs } from '../../data/siteData'
import AccordionItem from '../ui/AccordionItem'
import SectionHeader from '../ui/SectionHeader'

function FaqSection({
  title = 'Frequently asked questions',
  description = 'Answers to common questions about how Manuta supports everyday business operations.',
}) {
  return (
    <section className="section-space">
      <div className="container-shell">
        <SectionHeader eyebrow="FAQ" title={title} description={description} centered />
        <div className="mx-auto mt-12 max-w-4xl space-y-4">
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FaqSection
