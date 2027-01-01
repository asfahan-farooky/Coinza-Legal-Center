import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Download, Menu, X } from 'lucide-react'
import { CoinBadge } from './CoinBadge'
import { APP_CONFIG } from '../config/appConfig'

const navLinks = [
  { label: 'Home', target: 'home' },
  { label: 'Features', target: 'features' },
  { label: 'How It Works', target: 'how-it-works' },
  { label: 'FAQ', target: 'faq' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const handleNavClick = (targetId) => {
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate(targetId === 'home' ? '/' : `/#${targetId}`)
      return
    }

    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="no-print sticky top-0 z-50 border-b border-white/[0.08] bg-[#17152B]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 rounded-xl pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C443]/60"
        >
          <CoinBadge
            size="sm"
            className="h-9 w-9 sm:h-10 sm:w-10 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="text-lg font-extrabold tracking-wide text-white">
            {APP_CONFIG.appName}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => handleNavClick(item.target)}
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-200/90 transition hover:bg-white/[0.07] hover:text-[#FFE799]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <button
            type="button"
            onClick={() => handleNavClick('download')}
            className="coinza-btn-gold inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span>Download APK</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition hover:bg-white/[0.12] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#17152B]/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className="flex w-full items-center rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-slate-200 transition hover:bg-white/[0.08] hover:text-[#FFE799]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick('download')}
              className="coinza-btn-gold mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>Download APK</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
