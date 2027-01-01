import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  ChevronRight,
  Download,
  FileText,
  HelpCircle,
  Home,
  Menu,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react'
import { CoinBadge } from './CoinBadge'
import { APP_CONFIG } from '../config/appConfig'

const navLinks = [
  { label: 'Home', target: 'home', icon: Home },
  { label: 'Features', target: 'features', icon: Sparkles },
  { label: 'How It Works', target: 'how-it-works', icon: Workflow },
  { label: 'FAQ', target: 'faq', icon: HelpCircle },
]

const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy', icon: ShieldCheck },
  { label: 'Terms & Conditions', to: '/terms', icon: FileText },
]

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  // Lock page scroll and allow Escape key to close the side drawer
  useEffect(() => {
    if (!drawerOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [drawerOpen])

  const handleNavClick = (targetId) => {
    setDrawerOpen(false)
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
    <>
      <header className="no-print coinza-glass-nav sticky top-0 z-40">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={() => setDrawerOpen(false)}
            className="group flex items-center gap-2.5 rounded-xl pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C46]/40"
          >
            <CoinBadge
              size="sm"
              className="h-9 w-9 sm:h-10 sm:w-10 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="text-lg font-extrabold tracking-wide text-[#072E25]">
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
                className="rounded-xl px-3.5 py-2 text-sm font-semibold text-[#0F2A22]/85 transition-all duration-200 hover:bg-white/70 hover:text-[#072E25] hover:shadow-sm"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center md:flex">
            <button
              type="button"
              onClick={() => handleNavClick('download')}
              className="coinza-btn-emerald inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold"
            >
              <Download className="h-4 w-4 shrink-0 text-[#F7E199]" />
              <span>Download APK</span>
            </button>
          </div>

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-side-menu"
            aria-label="Open navigation menu"
            className="coinza-glass-pill inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#072E25] transition-transform duration-200 active:scale-95 md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile slide-in side drawer (always mounted for smooth open/close transitions) */}
      <div
        className={`no-print fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          drawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!drawerOpen}
      >
        {/* Blurred backdrop */}
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-[#072E25]/35 backdrop-blur-sm"
        />

        {/* Right-side liquid glass drawer panel */}
        <aside
          id="mobile-side-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className={`coinza-drawer absolute right-0 top-0 flex h-full w-[min(82vw,320px)] flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between border-b border-[#0D5C46]/10 px-5 py-4">
            <Link
              to="/"
              onClick={() => setDrawerOpen(false)}
              className="flex items-center gap-2.5"
            >
              <CoinBadge size="sm" className="h-9 w-9" />
              <div className="leading-tight">
                <p className="text-base font-extrabold tracking-wide text-[#072E25]">
                  {APP_CONFIG.appName}
                </p>
                <p className="text-[11px] font-medium text-[#0D5C46]/80">
                  Android Rewards App
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="coinza-glass-pill inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#072E25] transition-transform duration-200 active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer navigation links */}
          <div className="flex-1 overflow-y-auto px-4 py-5">
            <p className="mb-2.5 px-3 text-[11px] font-bold uppercase tracking-wider text-[#0D5C46]/70">
              Menu
            </p>
            <nav aria-label="Mobile side navigation" className="space-y-1.5">
              {navLinks.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.target}
                    type="button"
                    onClick={() => handleNavClick(item.target)}
                    className="group flex w-full items-center justify-between rounded-2xl border border-transparent px-3.5 py-3 text-left text-sm font-semibold text-[#072E25] transition-all duration-200 hover:border-white/80 hover:bg-white/65 active:scale-[0.99]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0D5C46]/10 text-[#0D5C46] transition group-hover:bg-[#0D5C46] group-hover:text-[#F7E199]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 text-[#0D5C46]/45 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0D5C46]" />
                  </button>
                )
              })}
            </nav>

            <p className="mb-2.5 mt-7 px-3 text-[11px] font-bold uppercase tracking-wider text-[#0D5C46]/70">
              Legal
            </p>
            <nav aria-label="Mobile legal links" className="space-y-1.5">
              {legalLinks.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.to
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setDrawerOpen(false)}
                    className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.99] ${
                      isActive
                        ? 'border-[#D4AF37]/50 bg-[#FDF9EC]/90 text-[#072E25]'
                        : 'border-transparent text-[#0F2A22]/85 hover:border-white/80 hover:bg-white/65'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#9A7616]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 text-[#0D5C46]/45" />
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Drawer bottom CTA */}
          <div className="border-t border-[#0D5C46]/10 p-4">
            <button
              type="button"
              onClick={() => handleNavClick('download')}
              className="coinza-btn-emerald inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-bold"
            >
              <Download className="h-4 w-4 shrink-0 text-[#F7E199]" />
              <span>Download COINZA APK</span>
            </button>
          </div>
        </aside>
      </div>
    </>
  )
}
