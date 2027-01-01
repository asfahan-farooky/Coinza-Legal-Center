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
    <footer className="mt-20 border-t border-white/[0.08] bg-[#100E1F]/90 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <CoinBadge size="sm" />
              <span className="text-lg font-extrabold tracking-wide text-white">
                {APP_CONFIG.appName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {APP_CONFIG.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F5C443]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('home')}
                  className="text-slate-300 transition hover:text-[#FFE799]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('features')}
                  className="text-slate-300 transition hover:text-[#FFE799]"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('faq')}
                  className="text-slate-300 transition hover:text-[#FFE799]"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F5C443]">
              Legal &amp; Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-slate-300 transition hover:text-[#FFE799]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-slate-300 transition hover:text-[#FFE799]"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              {APP_CONFIG.supportEmail && (
                <li>
                  <a
                    href={`mailto:${APP_CONFIG.supportEmail}`}
                    className="inline-flex items-center gap-2 font-medium text-[#A3E635] transition hover:text-[#D9F99D]"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    <span>Contact Us</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {APP_CONFIG.copyrightYear} {APP_CONFIG.appName}. All Rights Reserved.</p>
          <p>
            Official support:{' '}
            <a
              href={`mailto:${APP_CONFIG.supportEmail}`}
              className="text-slate-300 underline decoration-white/25 underline-offset-2 transition hover:text-[#FFE799]"
            >
              {APP_CONFIG.supportEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
