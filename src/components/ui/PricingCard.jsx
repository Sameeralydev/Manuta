import { Check } from 'lucide-react'
import Button from './Button'

function PricingCard({ name, price, period, description, features, cta, featured = false }) {
  return (
    <article className={`card-base relative flex h-full flex-col p-6 sm:p-8 ${featured ? 'border-brand-red shadow-soft ring-1 ring-brand-red/20' : ''}`}>
      {featured ? <span className="absolute right-6 top-6 rounded-full bg-brand-red px-3 py-1 text-xs font-semibold text-white">Recommended</span> : null}
      <h3 className="text-2xl font-bold">{name}</h3>
      <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
      <div className="mt-6 flex items-end gap-1">
        <span className="text-4xl font-extrabold">{price}</span>
        <span className="pb-1 text-sm text-ink-muted">{period}</span>
      </div>
      <ul className="mt-8 space-y-3 text-sm text-ink-muted">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-state-green text-action-green">
              <Check size={14} />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Button variant={featured ? 'primary' : 'secondary'} to="/contact" className="w-full">
          {cta}
        </Button>
      </div>
    </article>
  )
}

export default PricingCard
