import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '../../data/siteData'
import BrandLogo from '../ui/BrandLogo'
import Button from '../ui/Button'

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${scrolled ? 'bg-brand-red/95 shadow-soft backdrop-blur' : 'bg-brand-red'}`}>
      <div className="container-shell">
        <div className="flex min-h-[76px] items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3 text-white">
            <BrandLogo textClassName="text-white" subtextClassName="text-white/70" />
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2 text-sm font-medium transition ${
                    isActive ? 'bg-white/15 text-white' : 'text-white/85 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Button to="/contact" variant="light-outline">
              Book Demo
            </Button>
            <Button to="/contact" variant="light">
              Get Started
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-white/10 bg-brand-dark lg:hidden">
          <div className="container-shell py-4">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) => `rounded-xl px-4 py-3 text-sm font-medium ${isActive ? 'bg-white/15 text-white' : 'text-white/85'}`}
                >
                  {link.label}
                </NavLink>
              ))}
              <Button to="/contact" variant="light" className="mt-3 w-full">
                Get Started
              </Button>
              <Button to="/contact" variant="light-outline" className="w-full">
                Book Demo
              </Button>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
