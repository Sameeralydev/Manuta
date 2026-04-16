import { testimonials } from '../../data/siteData'
import SectionHeader from '../ui/SectionHeader'
import TestimonialCard from '../ui/TestimonialCard'

function Testimonials() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Customer Trust"
          title="Businesses choose Manuta for practical control and dependable daily use"
          description="From local stores to wholesale teams, Manuta helps businesses simplify operations and improve visibility."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
