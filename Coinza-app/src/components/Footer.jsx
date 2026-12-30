import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { CoinBadge } from './CoinBadge'
import { SITE_CONFIG } from '../data/legalContent'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#0D5C46]/10 bg-white/70 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <CoinBadge size="sm" className="h-9 w-9 rounded-xl shadow-sm" />
            <div>
              <p className="text-sm font-bold text-[#072E25]">{SITE_CONFIG.appName}</p>
              <p className="text-xs text-[#0F2A22]/65">
                © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.appName}. All rights reserved.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <Link
              to="/privacy-policy"
              className="font-medium text-[#0F2A22]/75 transition hover:text-[#0D5C46]"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="font-medium text-[#0F2A22]/75 transition hover:text-[#0D5C46]"
            >
              Terms &amp; Conditions
            </Link>
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0D5C46] transition hover:text-[#072E25]"
            >
              <Mail className="h-4 w-4" />
              <span>{SITE_CONFIG.supportEmail}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
