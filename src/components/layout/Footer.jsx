import { Link } from 'react-router-dom'
import { industries, navLinks, solutions } from '../../data/siteData'
import BrandLogo from '../ui/BrandLogo'

function Footer() {
  return (
    <footer className="bg-ink-dark py-16 text-white">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr_1fr]">
          <div>
            <BrandLogo textClassName="text-white" subtextClassName="text-white/60" />
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              Manuta helps businesses simplify billing, invoicing, inventory, expenses, reporting,
              and branch operations with practical software made for growth.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Links</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Solutions</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {solutions.slice(0, 6).map((solution) => (
                <li key={solution.title}>{solution.title}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Industries</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {industries.slice(0, 6).map((industry) => (
                <li key={industry.title}>{industry.title}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Support</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>sales@manuta.com</li>
              <li>support@manuta.com</li>
              <li>+92 300 1234567</li>
              <li>Mon-Sat, 9:00 AM to 7:00 PM</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-white/50">
          Copyright 2026 Manuta. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
