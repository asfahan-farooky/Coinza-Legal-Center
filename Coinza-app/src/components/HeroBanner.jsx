import { Calendar, Shield } from 'lucide-react'
import { CoinBadge } from './CoinBadge'

export function HeroBanner({ title, subtitle, effectiveDate, appName = 'Coinza', eyebrow }) {
  return (
    <div className="coinza-hero relative overflow-hidden rounded-3xl px-6 py-8 text-white sm:px-10 sm:py-11">
      {/* Subtle decorative rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full border border-[#D4AF37]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-4 h-36 w-36 rounded-full border border-[#D4AF37]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 left-10 h-44 w-44 rounded-full bg-emerald-400/10 blur-2xl"
      />

      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4 sm:items-center sm:gap-5">
          <CoinBadge size="lg" />

          <div className="min-w-0">
            {eyebrow && (
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-1 text-xs font-semibold tracking-wide text-[#F7E199]">
                <Shield className="h-3.5 w-3.5" />
                <span>{eyebrow}</span>
              </div>
            )}
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#F7E199] backdrop-blur-sm">
            <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Last Updated: {effectiveDate}</span>
          </div>
          <span className="inline-flex items-center rounded-full border border-white/15 bg-black/15 px-3 py-1 text-xs font-medium text-emerald-100/90">
            App: {appName}
          </span>
        </div>
      </div>
    </div>
  )
}
