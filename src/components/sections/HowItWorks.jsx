import { howItWorks } from '../../data/siteData'
import SectionHeader from '../ui/SectionHeader'

function HowItWorks() {
  return (
    <section className="section-space bg-white">
      <div className="container-shell">
        <SectionHeader
          eyebrow="How It Works"
          title="A clear path from setup to stronger business control"
          description="Manuta is designed to be practical from day one, so teams can start using it quickly and keep improving visibility over time."
          centered
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          {howItWorks.map((step, index) => (
            <article key={step.title} className="card-base h-full p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red text-lg font-bold text-white">
                {index + 1}
              </div>
              <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-muted">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
