import { benefits } from '../../data/siteData'
import BenefitCard from '../ui/BenefitCard'
import SectionHeader from '../ui/SectionHeader'

function WhyManuta() {
  return (
    <section className="section-space bg-white">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Why Manuta"
          title="Built to simplify operations without sacrificing business control"
          description="Manuta helps business owners reduce manual work, organize operations, and make better decisions with clearer information."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.title} {...benefit} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyManuta
