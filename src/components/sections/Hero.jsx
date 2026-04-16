import { CheckCircle2 } from 'lucide-react'
import { heroProofs } from '../../data/siteData'
import Button from '../ui/Button'
import ProductMockup from '../ui/ProductMockup'

function Hero() {
  return (
    <section className="overflow-hidden bg-hero-glow pt-28">
      <div className="container-shell pb-16 sm:pb-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="inline-flex rounded-full bg-state-red px-4 py-2 text-sm font-semibold text-brand-red">
              Built for retailers, wholesalers, pharmacies, and growing businesses
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Business software that keeps your billing, stock, and growth in control
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-muted">
              Manuta brings billing, invoicing, accounting support, inventory management, POS
              billing, and reporting together so small and growing businesses can run with more
              clarity every day.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/contact">Start Free</Button>
              <Button to="/contact" variant="secondary">
                Book Demo
              </Button>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {heroProofs.map((proof) => (
                <div key={proof} className="flex items-start gap-3 rounded-2xl bg-white/80 p-4 shadow-sm backdrop-blur">
                  <CheckCircle2 size={18} className="mt-0.5 text-action-green" />
                  <span className="text-sm font-medium text-ink-dark">{proof}</span>
                </div>
              ))}
            </div>
          </div>
          <ProductMockup />
        </div>
      </div>
    </section>
  )
}

export default Hero
