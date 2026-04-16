import { industries } from '../../data/siteData'
import IndustryCard from '../ui/IndustryCard'
import SectionHeader from '../ui/SectionHeader'

function IndustriesGrid() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Industries"
          title="Manuta fits the needs of diverse business types"
          description="Whether you sell products, manage inventory, run branches, or provide services, Manuta supports daily operations with practical business tools."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {industries.map((industry) => (
            <IndustryCard key={industry.title} {...industry} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default IndustriesGrid
