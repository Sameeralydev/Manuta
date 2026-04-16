import { Check } from 'lucide-react'
import Seo from '../components/Seo'
import CtaBanner from '../components/sections/CtaBanner'
import FaqSection from '../components/sections/FaqSection'
import PricingCard from '../components/ui/PricingCard'
import SectionHeader from '../components/ui/SectionHeader'
import { comparisonRows, pricingPlans } from '../data/siteData'

function Pricing() {
  return (
    <>
      <Seo title="Pricing | Manuta" />
      <section className="overflow-hidden bg-hero-glow pt-28">
        <div className="container-shell section-space">
          <SectionHeader
            eyebrow="Pricing"
            title="Choose a plan that fits your business stage"
            description="Start with the essentials for daily billing, then upgrade into richer analytics, user control, and branch-level visibility as your business grows."
            centered
          />
          <div className="mt-8 flex justify-center">
            <div className="inline-flex rounded-2xl border border-surface-border bg-white p-2 shadow-sm">
              <button type="button" className="rounded-xl bg-brand-red px-5 py-3 text-sm font-semibold text-white">
                Monthly
              </button>
              <button type="button" className="rounded-xl px-5 py-3 text-sm font-semibold text-ink-muted">
                Yearly
              </button>
            </div>
          </div>
          <div className="mt-12 grid gap-6 xl:grid-cols-3">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.name} {...plan} />
            ))}
          </div>
        </div>
      </section>
      <section className="section-space bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Comparison"
            title="A quick feature comparison across plans"
            description="Use this overview to understand which plan fits your current billing, reporting, and growth needs."
          />
          <div className="mt-12 overflow-hidden rounded-[2rem] border border-surface-border bg-white shadow-sm">
            <div className="overflow-x-auto">
              <div className="min-w-[720px]">
                <div className="grid grid-cols-4 border-b bg-slate-50 text-sm font-semibold">
                  <div className="p-4">Feature</div>
                  {pricingPlans.map((plan) => (
                    <div key={plan.name} className="p-4 text-center">
                      {plan.name}
                    </div>
                  ))}
                </div>
                {comparisonRows.map((row) => (
                  <div key={row.label} className="grid grid-cols-4 border-b last:border-b-0">
                    <div className="p-4 text-sm font-medium">{row.label}</div>
                    {row.values.map((value, index) => (
                      <div key={`${row.label}-${index}`} className="flex items-center justify-center p-4 text-sm text-ink-muted">
                        {value === 'Included' ? (
                          <span className="inline-flex items-center gap-2 font-semibold text-action-green">
                            <Check size={16} />
                            Included
                          </span>
                        ) : (
                          value
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <FaqSection
        title="Questions about pricing and plans"
        description="Common questions about trials, plan fit, scaling, and how Manuta supports growing businesses."
      />
      <CtaBanner
        title="Need help choosing the right plan?"
        description="Talk to our team and we’ll help you match the right Manuta setup to your current operations."
      />
    </>
  )
}

export default Pricing
