import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, FileText, Mail, ShieldCheck } from 'lucide-react'
import { HeroBanner } from '../components/HeroBanner'
import { PRIVACY_POLICY, SITE_CONFIG, TERMS_AND_CONDITIONS } from '../data/legalContent'

const legalCards = [
  {
    to: '/privacy-policy',
    title: 'Privacy Policy',
    badge: '9 Sections',
    icon: ShieldCheck,
    description:
      'Learn how Coinza collects, uses, stores, and protects your Google account info, gameplay activity, payout details, and ad consent preferences.',
    highlights: [
      'Google Sign-In & Firebase security',
      'AdMob & UMP consent controls',
      'Account deletion & data retention',
    ],
  },
  {
    to: '/terms',
    title: 'Terms & Conditions',
    badge: '9 Sections',
    icon: FileText,
    description:
      'Review eligibility rules, daily play limits, coin-to-cash conversion rates, UPI/PayPal payout responsibilities, and fair-play guidelines.',
    highlights: [
      '5 free daily plays + rewarded ads',
      '10,000 coins = ₹100 conversion rate',
      'Manual withdrawal review process',
    ],
  },
]

export function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <HeroBanner
        eyebrow="Official Legal Documentation"
        title="Coinza Legal Center"
        subtitle="Transparent privacy practices and clear terms for the Coinza Android gaming and rewards application. Review the documents below anytime."
        effectiveDate={SITE_CONFIG.effectiveDate}
        appName={SITE_CONFIG.appName}
      />

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {legalCards.map((card) => {
          const Icon = card.icon
          return (
            <Link
              key={card.to}
              to={card.to}
              className="coinza-card coinza-card-hover group flex h-full flex-col rounded-2xl p-6 sm:p-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C46]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#0D5C46] to-[#072E25] text-[#F7E199] shadow-sm">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center rounded-full border border-[#0D5C46]/15 bg-[#0D5C46]/[0.06] px-3 py-1 text-xs font-semibold text-[#0D5C46]">
                  {card.badge}
                </span>
              </div>

              <h2 className="mt-5 text-xl font-extrabold tracking-tight text-[#072E25] sm:text-2xl">
                {card.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#1F3A31]/80 sm:text-[15px]">
                {card.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#0D5C46]/10 pt-4">
                {card.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#0F2A22]/85"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D5C46]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <span className="inline-flex items-center gap-2 rounded-xl bg-[#0D5C46] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition group-hover:bg-[#0B4938]">
                  <span>Read {card.title}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Quick support bar */}
      <div className="coinza-card mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:px-7">
        <div className="flex items-start gap-3.5 sm:items-center">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/[0.18] text-[#9A7616] border border-[#D4AF37]/35">
            <Mail className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#072E25]">
              Have a privacy or withdrawal question?
            </h3>
            <p className="text-xs text-[#0F2A22]/70 sm:text-sm">
              Reach our support team regarding {PRIVACY_POLICY.shortTitle},{' '}
              {TERMS_AND_CONDITIONS.shortTitle}, or account deletion requests.
            </p>
          </div>
        </div>
        <a
          href={`mailto:${SITE_CONFIG.supportEmail}`}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-white px-4 py-2.5 text-sm font-semibold text-[#072E25] shadow-sm transition hover:border-[#D4AF37] hover:bg-[#FDF9EC]"
        >
          <Mail className="h-4 w-4 text-[#0D5C46]" />
          <span>{SITE_CONFIG.supportEmail}</span>
        </a>
      </div>
    </div>
  )
}
