import Seo from '../components/Seo'
import CtaBanner from '../components/sections/CtaBanner'
import FaqSection from '../components/sections/FaqSection'
import ProductPreview from '../components/sections/ProductPreview'
import FeatureCard from '../components/ui/FeatureCard'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'
import { featureGrid } from '../data/siteData'

const featureCategories = [
  { title: 'Billing', description: 'Fast invoices, clear bill flow, and practical support for front-desk operations.' },
  { title: 'Inventory', description: 'Track product movement, low stock, and purchase planning with better clarity.' },
  { title: 'Accounting', description: 'Maintain financial records with better visibility into income and expenses.' },
  { title: 'Expenses', description: 'Capture operational spend so you can review business performance more accurately.' },
  { title: 'Reports', description: 'Review trends, summaries, and dashboards to understand what needs action.' },
  { title: 'Users & Branches', description: 'Give teams access while staying in control across branches and responsibilities.' },
  { title: 'Cash & Bank', description: 'Monitor cash in hand and bank movement without fragmented records.' },
  { title: 'Sales & Purchase Control', description: 'Keep both sides of the transaction flow organized for stronger decision-making.' },
]

function Features() {
  return (
    <>
      <Seo title="Features | Manuta" />
      <section className="overflow-hidden bg-hero-glow pt-28">
        <div className="container-shell section-space">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex rounded-full bg-state-red px-4 py-2 text-sm font-semibold text-brand-red">
                Practical features for real business workflows
              </span>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Explore the full Manuta feature stack
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-muted">
                Billing, inventory, expenses, reports, users, branches, and financial visibility
                are organized into one business-ready platform built for everyday use.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/contact">Book Demo</Button>
                <Button to="/pricing" variant="secondary">
                  View Pricing
                </Button>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {featureCategories.map((category) => (
                <div key={category.title} className="card-base p-5">
                  <h3 className="text-lg font-bold">{category.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-muted">{category.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section-space bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Detailed Capabilities"
            title="Feature modules designed for speed, accuracy, and control"
            description="Each capability is structured to support the kind of daily operational work businesses manage every day."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {featureGrid.map((feature) => (
              <FeatureCard key={feature.title} {...feature} compact linkText="Learn more" />
            ))}
          </div>
        </div>
      </section>
      <ProductPreview
        eyebrow="Software View"
        title="A software experience that feels organized, practical, and business-ready"
        description="Manuta reflects the look of a serious SME software platform with a clean dashboard structure, clear actions, and strong visibility across core operations."
        reverse
      />
      <FaqSection
        title="Questions about Manuta features"
        description="A quick overview of how the platform supports businesses across billing, inventory, reporting, and branch management."
      />
      <CtaBanner
        title="See how Manuta fits your current workflow"
        description="Book a guided walkthrough and discover which features make the biggest difference for your business."
      />
    </>
  )
}

export default Features
