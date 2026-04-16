import Button from '../ui/Button'
import ProductMockup from '../ui/ProductMockup'
import SectionHeader from '../ui/SectionHeader'

function ProductPreview({
  eyebrow = 'Product Preview',
  title = 'Control sales, stock, expenses, and reports from one place',
  description = 'A practical dashboard gives owners and teams a clear view of business activity without the complexity of enterprise tools.',
  reverse = false,
  compact = false,
}) {
  return (
    <section className="section-space bg-white">
      <div className="container-shell">
        <div className={`grid items-center gap-12 ${reverse ? 'lg:grid-cols-[0.95fr_1.05fr]' : 'lg:grid-cols-[1.05fr_0.95fr]'}`}>
          <div className={reverse ? 'lg:order-2' : ''}>
            <SectionHeader eyebrow={eyebrow} title={title} description={description} />
            <div className="mt-8 space-y-4 text-sm leading-7 text-ink-muted">
              <p>
                Built to feel familiar and practical, the Manuta interface helps businesses move
                from daily transactions to stronger oversight.
              </p>
              <p>
                Teams can review sales, manage inventory, monitor expenses, and identify branch or
                product performance without switching between separate tools.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/contact">Start Free</Button>
              <Button to="/features" variant="secondary">
                Explore Features
              </Button>
            </div>
          </div>
          <div className={reverse ? 'lg:order-1' : ''}>
            <ProductMockup compact={compact} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductPreview
