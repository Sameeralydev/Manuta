import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

function AccordionItem({ question, answer }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="card-base overflow-hidden">
      <button type="button" onClick={() => setOpen((current) => !current)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left" aria-expanded={open}>
        <span className="text-base font-semibold">{question}</span>
        <ChevronDown size={18} className={`shrink-0 text-ink-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? <div className="border-t bg-slate-50 px-5 py-4 text-sm leading-6 text-ink-muted">{answer}</div> : null}
    </div>
  )
}

export default AccordionItem
