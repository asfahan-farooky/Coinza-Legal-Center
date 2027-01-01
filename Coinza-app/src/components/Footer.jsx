import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { CoinBadge } from './CoinBadge'
import { APP_CONFIG } from '../config/appConfig'

export function Footer() {
  const location = useLocation()
  const navigate = useNavigate()

  const goToSection = (id) => {
    if (location.pathname !== '/') {
      navigate(id === 'home' ? '/' : `/#${id}`)
      return
    }
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="mt-16 px-4 pb-6 sm:mt-20 sm:px-6 lg:px-8">
      <div className="coinza-surface mx-auto max-w-6xl rounded-3xl px-5 py-7 sm:px-8 sm:py-10">
        <div className="grid gap-7 md:grid-cols-[1.45fr_1fr_1fr] md:gap-10">
          {/* Brand */}
          <div className="text-center md:text-left">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <CoinBadge size="sm" />
              <span className="text-lg font-extrabold tracking-wide text-[#072E25]">
                {APP_CONFIG.appName}
              </span>
            </Link>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#1F3A31]/75 md:mx-0">
              {APP_CONFIG.tagline}
            </p>
          </div>

          {/* 2-column compact link grid on mobile, separate columns on desktop */}
          <div className="grid grid-cols-2 gap-6 border-t border-[#0D5C46]/10 pt-6 md:contents md:border-0 md:pt-0">
            {/* Navigation */}
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#0D5C46]">
                Explore
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => goToSection('home')}
                    className="font-medium text-[#0F2A22]/80 transition hover:text-[#0D5C46]"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => goToSection('features')}
                    className="font-medium text-[#0F2A22]/80 transition hover:text-[#0D5C46]"
                  >
                    Features
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => goToSection('faq')}
                    className="font-medium text-[#0F2A22]/80 transition hover:text-[#0D5C46]"
                  >
                    FAQ
                  </button>
                </li>
              </ul>
            </div>

            {/* Legal & Contact */}
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#0D5C46]">
                Legal &amp; Support
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/privacy-policy"
                    className="font-medium text-[#0F2A22]/80 transition hover:text-[#0D5C46]"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="font-medium text-[#0F2A22]/80 transition hover:text-[#0D5C46]"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
                {APP_CONFIG.supportEmail && (
                  <li>
                    <a
                      href={`mailto:${APP_CONFIG.supportEmail}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0D5C46] transition hover:text-[#072E25]"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0" />
                      <span>Contact Us</span>
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-[#0D5C46]/10 pt-5 text-center text-xs text-[#0F2A22]/65 md:mt-9 md:flex-row md:text-left">
          <p>© {APP_CONFIG.copyrightYear} {APP_CONFIG.appName}. All Rights Reserved.</p>

          {APP_CONFIG.supportEmail && (
            <a
              href={`mailto:${APP_CONFIG.supportEmail}`}
              className="coinza-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0D5C46] transition hover:border-[#D4AF37]/60 hover:text-[#072E25]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#9A7616]" />
              <span>{APP_CONFIG.supportEmail}</span>
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
