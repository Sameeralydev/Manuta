import Seo from '../components/Seo'
import CtaBanner from '../components/sections/CtaBanner'
import IndustriesGrid from '../components/sections/IndustriesGrid'
import SectionHeader from '../components/ui/SectionHeader'

const painPoints = [
  {
    title: 'Disconnected billing and stock records',
    description: 'Businesses struggle when sales happen faster than inventory updates and purchase follow-up.',
  },
  {
    title: 'Limited visibility into cash flow and expenses',
    description: 'Without organized financial records, owners make decisions with incomplete information.',
  },
  {
    title: 'Branch and user coordination challenges',
    description: 'As operations scale, teams need more structure, permissions, and centralized oversight.',
  },
]

const useCases = [
  'Manage retail counters with faster billing and product lookup.',
  'Track pharmacy stock and purchase cycles more accurately.',
  'Support wholesale orders, customer balances, and supplier records.',
  'Handle service invoices, collections, and operational spending.',
]

function Industries() {
  return (
    <>
      <Seo title="Industries | Manuta" />
      <section className="overflow-hidden bg-hero-glow pt-28">
        <div className="container-shell section-space">
          <SectionHeader
            eyebrow="Industries"
            title="Business software shaped for how different industries operate"
            description="Manuta adapts to businesses that need billing speed, inventory visibility, expense control, and reliable reporting without overcomplicated systems."
            centered
          />
        </div>
      </section>
      <IndustriesGrid />
      <section className="section-space bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Pain Points"
              title="Common operational problems Manuta helps solve"
              description="Manuta is built around practical business challenges that affect daily speed, accuracy, and visibility."
            />
          </div>
          <div className="grid gap-6">
            {painPoints.map((item) => (
              <article key={item.title} className="card-base p-6">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Use Cases"
            title="How businesses use Manuta every day"
            description="Teams use Manuta to reduce manual work, keep stock updated, and stay more organized across daily operations."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {useCases.map((useCase) => (
              <div key={useCase} className="card-base p-6 text-sm leading-7 text-ink-muted">
                {useCase}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner
        title="Find the right Manuta setup for your industry"
        description="Tell us how your business works and we’ll help you map the right billing, inventory, and reporting flow."
      />
    </>
  )
}

export default Industries
