import Seo from '../components/Seo'
import ContactForm from '../components/sections/ContactForm'
import FaqSection from '../components/sections/FaqSection'
import { contactCards, officeLocations } from '../data/siteData'

function Contact() {
  return (
    <>
      <Seo title="Contact | Manuta" />
      <section className="overflow-hidden bg-hero-glow pt-28">
        <div className="container-shell section-space">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full bg-state-red px-4 py-2 text-sm font-semibold text-brand-red">
              Contact
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Talk to the Manuta team
            </h1>
            <p className="mt-6 text-lg leading-8 text-ink-muted">
              Book a demo, ask about pricing, or get support for billing, inventory, and business
              software needs.
            </p>
          </div>
        </div>
      </section>
      <section className="section-space pt-0">
        <div className="container-shell grid gap-6 lg:grid-cols-3">
          {contactCards.map(({ title, description, value, icon: Icon }) => (
            <article key={title} className="card-base p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-state-green text-action-green">
                <Icon size={22} />
              </div>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
              <div className="mt-4 text-sm font-semibold text-brand-red">{value}</div>
            </article>
          ))}
        </div>
      </section>
      <section className="section-space bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <ContactForm
            title="Request your Manuta demo"
            description="Tell us a bit about your business and the Manuta team will reach out with the right next step."
            submitLabel="Request Demo"
          />
          <div className="space-y-6">
            <div className="card-base p-6">
              <h3 className="text-2xl font-bold">Support that feels practical</h3>
              <p className="mt-3 text-sm leading-7 text-ink-muted">
                We help businesses evaluate fit, get started, and stay supported as they move
                billing, inventory, and reporting into one system.
              </p>
            </div>
            <div className="card-base p-6">
              <h3 className="text-xl font-bold">Office and availability</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-ink-muted">
                {officeLocations.map((location) => (
                  <li key={location}>{location}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <FaqSection
        title="Quick contact questions"
        description="A few common questions about demos, support, setup, and how Manuta fits business workflows."
      />
    </>
  )
}

export default Contact
