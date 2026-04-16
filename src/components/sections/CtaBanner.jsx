import Button from '../ui/Button'

function CtaBanner({
  title = 'Ready to simplify billing, stock control, and daily business decisions?',
  description = 'Start with Manuta and give your team one place to manage sales, inventory, expenses, and growth.',
}) {
  return (
    <section className="section-space pt-0">
      <div className="container-shell">
        <div className="overflow-hidden rounded-[2rem] bg-brand-red px-6 py-10 text-white shadow-soft sm:px-10 lg:px-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
              <p className="mt-4 text-base leading-7 text-white/80 sm:text-lg">{description}</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button to="/contact" variant="light">
                Start Free
              </Button>
              <Button to="/contact" variant="light-outline">
                Book Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CtaBanner
