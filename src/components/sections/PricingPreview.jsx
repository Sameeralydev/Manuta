import { pricingPlans } from '../../data/siteData'
import Button from '../ui/Button'
import PricingCard from '../ui/PricingCard'
import SectionHeader from '../ui/SectionHeader'

function PricingPreview() {
  return (
    <section className="section-space bg-white">
      <div className="container-shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Pricing"
            title="Flexible plans for every stage of business growth"
            description="Start with the essentials, then expand into richer controls and multi-branch visibility as your operations grow."
          />
          <Button to="/pricing" variant="secondary">
            View Full Pricing
          </Button>
        </div>
        <div className="mt-12 grid gap-6 xl:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingPreview
