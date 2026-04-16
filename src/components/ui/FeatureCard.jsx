import { ArrowRight } from 'lucide-react'

function FeatureCard({ icon: Icon, title, description, compact = false, linkText = 'Learn More' }) {
  return (
    <article className={`card-base group h-full ${compact ? 'p-5' : 'p-6'} hover:-translate-y-1 hover:shadow-soft`}>
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-state-red text-brand-red">
        <Icon size={22} />
      </div>
      <h3 className="mt-5 text-xl font-bold">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
      <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-red">
        {linkText}
        <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </article>
  )
}

export default FeatureCard
