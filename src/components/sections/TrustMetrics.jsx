import { trustMetrics } from '../../data/siteData'

function TrustMetrics() {
  return (
    <section className="section-space pt-0">
      <div className="container-shell">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {trustMetrics.map(({ title, value, description, icon: Icon, accent }) => (
            <article key={title} className="card-base h-full p-5 hover:shadow-soft">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accent}`}>
                <Icon size={22} />
              </div>
              <div className="mt-5 text-lg font-bold">{title}</div>
              <div className="mt-1 text-sm font-semibold text-brand-red">{value}</div>
              <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustMetrics
