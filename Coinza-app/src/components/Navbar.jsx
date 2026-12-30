import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FileText, Menu, ShieldCheck, X } from 'lucide-react'
import { CoinBadge } from './CoinBadge'
import { SITE_CONFIG } from '../data/legalContent'

const navItems = [
  { to: '/privacy-policy', label: 'Privacy Policy', icon: ShieldCheck },
  { to: '/terms', label: 'Terms & Conditions', icon: FileText },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#0D5C46]/10 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C46]/40 rounded-xl pr-2"
        >
          <CoinBadge size="sm" className="h-10 w-10 rounded-xl transition-transform duration-200 group-hover:scale-[1.04]" />
          <div className="flex flex-col leading-tight">
            <span className="text-base font-extrabold tracking-tight text-[#072E25]">
              {SITE_CONFIG.appName}
            </span>
            <span className="text-[11px] font-medium tracking-wide text-[#0D5C46]/80">
              Legal Center
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Legal navigation" className="hidden items-center gap-1.5 sm:flex">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#0D5C46] text-white shadow-sm ring-1 ring-[#D4AF37]/40'
                      : 'text-[#0F2A22]/80 hover:bg-[#0D5C46]/[0.08] hover:text-[#072E25]'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0D5C46]/15 bg-white/90 text-[#072E25] transition hover:bg-[#0D5C46]/5 sm:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#0D5C46]/10 bg-white/95 px-4 pb-4 pt-2 backdrop-blur-xl sm:hidden">
          <nav aria-label="Mobile legal navigation" className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-[#0D5C46] text-white shadow-sm'
                        : 'text-[#0F2A22]/85 hover:bg-[#0D5C46]/[0.08]'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
