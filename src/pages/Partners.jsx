import Seo from '../components/Seo'
import ContactForm from '../components/sections/ContactForm'
import CtaBanner from '../components/sections/CtaBanner'
import SectionHeader from '../components/ui/SectionHeader'
import { partnerBenefits, partnerSteps } from '../data/siteData'

function Partners() {
  return (
    <>
      <Seo title="Partners | Manuta" />
      <section className="overflow-hidden bg-hero-glow pt-28">
        <div className="container-shell section-space">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
            <div>
              <span className="inline-flex rounded-full bg-state-red px-4 py-2 text-sm font-semibold text-brand-red">
                Reseller and affiliate opportunities
              </span>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Partner with Manuta to grow your software business
              </h1>
              <p className="mt-6 text-lg leading-8 text-ink-muted">
                Work with a business-focused software product built for SMEs, retailers, pharmacies,
                wholesalers, and multi-branch companies that need practical operations control.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {partnerBenefits.map(({ title, description, icon: Icon }) => (
                <article key={title} className="card-base p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-state-blue text-action-blue">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-muted">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section-space bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Why Partner"
            title="Built to help partners sell with confidence"
            description="Manuta gives partners a practical product story, repeatable sales motion, and recurring revenue potential."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-4">
            {partnerSteps.map((step, index) => (
              <article key={step} className="card-base p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red text-lg font-bold text-white">
                  {index + 1}
                </div>
                <p className="mt-5 text-sm leading-7 text-ink-muted">{step}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Partner Inquiry"
              title="Tell us about your market, business, and growth goals"
              description="We work with implementation partners, resellers, consultants, and affiliates who want to help SMEs modernize their operations."
            />
          </div>
          <ContactForm
            title="Apply to become a Manuta partner"
            description="Share your business details and we’ll get back to discuss the fit, onboarding process, and collaboration model."
            submitLabel="Submit Partner Inquiry"
          />
        </div>
      </section>
      <CtaBanner
        title="Want to grow with a practical SME software product?"
        description="Join the Manuta partner network and unlock new revenue with business-ready software solutions."
      />
    </>
  )
}

export default Partners
