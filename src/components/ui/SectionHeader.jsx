function SectionHeader({ eyebrow, title, description, align = 'left', centered = false }) {
  const isCentered = centered || align === 'center'

  return (
    <div className={isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? (
        <span className="mb-4 inline-flex rounded-full bg-state-red px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-ink-muted sm:text-lg">{description}</p> : null}
    </div>
  )
}

export default SectionHeader
