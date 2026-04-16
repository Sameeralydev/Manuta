import { featureGrid } from '../../data/siteData'
import FeatureCard from '../ui/FeatureCard'
import SectionHeader from '../ui/SectionHeader'

function FeatureGrid() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Key Features"
          title="Practical capabilities for billing, stock, expenses, and business visibility"
          description="Every feature is designed to help teams move faster, stay accurate, and understand performance with less effort."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featureGrid.map((feature) => (
            <FeatureCard key={feature.title} {...feature} compact linkText="See capability" />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeatureGrid
