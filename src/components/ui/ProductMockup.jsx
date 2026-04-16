import { ArrowUpRight, CircleDollarSign, Package, Receipt, Wallet } from 'lucide-react'

function StatChip({ label, value, tone }) {
  return (
    <div className={`rounded-2xl px-4 py-3 ${tone}`}>
      <div className="text-xs font-medium text-ink-muted">{label}</div>
      <div className="mt-1 text-lg font-bold text-ink-dark">{value}</div>
    </div>
  )
}

function ProductMockup({ compact = false }) {
  return (
    <div className="relative">
      <div className="absolute inset-6 rounded-[2rem] bg-brand-red/10 blur-3xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[2rem] border border-surface-border bg-white shadow-soft">
        <div className="flex items-center justify-between bg-brand-red px-5 py-4 text-white">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-white/70">Manuta</div>
            <div className="text-lg font-semibold">Business Overview</div>
          </div>
          <button type="button" className="rounded-xl bg-white/15 px-3 py-2 text-sm font-medium backdrop-blur">
            Today
          </button>
        </div>
        <div className={`grid gap-4 bg-slate-100 p-4 ${compact ? 'md:grid-cols-1' : 'md:grid-cols-[220px_minmax(0,1fr)]'}`}>
          <aside className="rounded-2xl bg-white p-4">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">Menu</div>
            <div className="mt-4 space-y-3">
              {[
                ['Dashboard', true],
                ['Billing', false],
                ['Inventory', false],
                ['Purchases', false],
                ['Reports', false],
              ].map(([item, active]) => (
                <div key={item} className={`rounded-xl px-4 py-3 text-sm font-medium ${active ? 'bg-state-red text-brand-red' : 'bg-slate-50 text-ink-muted'}`}>
                  {item}
                </div>
              ))}
            </div>
          </aside>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatChip label="Sales" value="PKR 248K" tone="bg-state-green" />
              <StatChip label="Expenses" value="PKR 34K" tone="bg-state-orange" />
              <StatChip label="Receivables" value="PKR 92K" tone="bg-state-blue" />
              <StatChip label="Products" value="1,240" tone="bg-state-red" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[1.3fr_0.9fr]">
              <div className="rounded-2xl bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold">Performance Summary</div>
                    <div className="text-xs text-ink-muted">Sales, purchases, and cash flow</div>
                  </div>
                  <div className="rounded-xl bg-state-blue px-3 py-2 text-sm font-semibold text-action-blue">+12.4%</div>
                </div>
                <div className="mt-6 h-44 rounded-2xl bg-gradient-to-b from-state-blue to-white p-4">
                  <div className="flex h-full items-end gap-3">
                    {[45, 72, 56, 88, 64, 94, 78].map((height, index) => (
                      <div key={index} className="flex-1 rounded-t-xl bg-action-blue/80" style={{ height: `${height}%` }} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl bg-white p-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-state-red p-3 text-brand-red">
                      <Receipt size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Recent invoices</div>
                      <div className="text-xs text-ink-muted">12 invoices billed today</div>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-state-green p-3 text-action-green">
                      <Package size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Stock alerts</div>
                      <div className="text-xs text-ink-muted">18 items need replenishment</div>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-state-orange p-3 text-action-orange">
                      <Wallet size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Cash & bank</div>
                      <div className="text-xs text-ink-muted">Balanced across 3 active accounts</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-state-blue p-3 text-action-blue">
                    <CircleDollarSign size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Receivables tracker</div>
                    <div className="text-xs text-ink-muted">Follow outstanding balances faster</div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-white p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-state-green p-3 text-action-green">
                      <ArrowUpRight size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Branch growth</div>
                      <div className="text-xs text-ink-muted">North branch sales up 18%</div>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-action-green">Healthy</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductMockup
