import { solutions } from '../../data/siteData'
import FeatureCard from '../ui/FeatureCard'
import SectionHeader from '../ui/SectionHeader'

function Solutions() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Core Solutions"
          title="Everything you need to run your business with more confidence"
          description="From billing and invoicing to inventory and expense control, Manuta is structured for practical daily use in real businesses."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {solutions.map((solution) => (
            <FeatureCard key={solution.title} {...solution} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Solutions
