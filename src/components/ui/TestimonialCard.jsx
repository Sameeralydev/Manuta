function TestimonialCard({ quote, name, role, business }) {
  return (
    <article className="card-base h-full p-6">
      <div className="text-4xl font-bold leading-none text-brand-red">“</div>
      <p className="mt-4 text-sm leading-7 text-ink-muted">{quote}</p>
      <div className="mt-6 border-t border-surface-border pt-4">
        <div className="font-semibold">{name}</div>
        <div className="text-sm text-ink-muted">
          {role} • {business}
        </div>
      </div>
    </article>
  )
}

export default TestimonialCard
