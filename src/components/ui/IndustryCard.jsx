function IndustryCard({ icon: Icon, title, description }) {
  return (
    <article className="card-base h-full p-6 hover:-translate-y-1 hover:border-brand-red/30 hover:shadow-soft">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-state-green text-action-green">
        <Icon size={22} />
      </div>
      <h3 className="mt-5 text-xl font-bold">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
    </article>
  )
}

export default IndustryCard
