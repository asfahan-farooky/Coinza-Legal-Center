import { CalendarDays, Gamepad2, ShieldCheck, Wallet } from 'lucide-react'
import { APP_CONFIG, APP_SCREENSHOTS } from '../../config/appConfig'

const modulePreviews = [
  {
    id: 'games-hub',
    label: 'Casual Games Hub',
    caption: '5 built-in games with 5 free plays per game each day.',
    icon: Gamepad2,
    items: [
      'Scratch Card',
      'Spin & Win',
      'Tic Tac Toe',
      'Ball Bounce',
      'Bubble Shooter',
    ],
  },
  {
    id: 'daily-loot',
    label: '7-Day Daily Loot Calendar',
    caption: 'Track your daily streak progress across a 7-day cycle.',
    icon: CalendarDays,
    days: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
  },
  {
    id: 'wallet-overview',
    label: 'Wallet & Payout Tracking',
    caption: 'Review coin conversion status, payout details, and updates.',
    icon: Wallet,
    rows: [
      'Google Sign-In Account Sync',
      'Coin Conversion Records',
      'UPI / PayPal Payout Details',
      'Withdrawal Review Status',
    ],
  },
]

function PhoneFrame({ children, title }) {
  return (
    <div className="flex flex-col items-center">
      <div className="coinza-phone w-full max-w-[270px] rounded-[2.2rem] p-2.5">
        <div className="mx-auto mb-2 flex h-4 w-20 items-center justify-center rounded-full bg-black/70">
          <span className="h-1 w-8 rounded-full bg-slate-700" />
        </div>
        <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-[#1E1A3B] to-[#110F22]">
          {children}
        </div>
      </div>
      {title && <p className="mt-4 text-center text-sm font-bold text-white">{title}</p>}
    </div>
  )
}

export function AppPreviewSection() {
  const hasRealScreenshots = APP_SCREENSHOTS.length > 0

  return (
    <section id="preview" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-purple-400/35 bg-purple-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-purple-200">
            App Preview
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Explore the <span className="coinza-text-gold">{APP_CONFIG.appName}</span> Experience
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {hasRealScreenshots
              ? 'Take a closer look at the actual COINZA Android interface.'
              : 'A clean overview of the core modules available inside the COINZA Android app. Real device screenshots will appear here once added.'}
          </p>
        </div>

        {hasRealScreenshots ? (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {APP_SCREENSHOTS.map((shot) => (
              <PhoneFrame key={shot.src} title={shot.title}>
                <img
                  src={shot.src}
                  alt={shot.alt || shot.title}
                  className="block h-auto w-full object-cover object-top"
                  loading="lazy"
                />
              </PhoneFrame>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {modulePreviews.map((mod) => {
              const Icon = mod.icon
              return (
                <div key={mod.id} className="flex flex-col items-center">
                  <PhoneFrame title={mod.label}>
                    <div className="flex min-h-[340px] flex-col p-4">
                      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5C443]/15 text-[#F5C443]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="text-xs font-bold text-white">{APP_CONFIG.appName}</span>
                        </div>
                        <span className="rounded-full bg-white/[0.07] px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                          Module Preview
                        </span>
                      </div>

                      {mod.items && (
                        <div className="mt-4 space-y-2">
                          {mod.items.map((game) => (
                            <div
                              key={game}
                              className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-slate-100"
                            >
                              <span>{game}</span>
                              <span className="rounded bg-[#A3E635]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#D9F99D]">
                                Daily Plays
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {mod.days && (
                        <div className="mt-4 grid grid-cols-2 gap-2">
                          {mod.days.map((day, idx) => (
                            <div
                              key={day}
                              className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-semibold ${
                                idx === 6
                                  ? 'col-span-2 border-[#F5C443]/40 bg-[#F5C443]/12 text-[#FFE799]'
                                  : 'border-white/[0.07] bg-white/[0.04] text-slate-200'
                              }`}
                            >
                              <span>{day}</span>
                              <CalendarDays className="h-3.5 w-3.5 opacity-80" />
                            </div>
                          ))}
                        </div>
                      )}

                      {mod.rows && (
                        <div className="mt-4 space-y-2.5">
                          {mod.rows.map((row) => (
                            <div
                              key={row}
                              className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 py-3 text-xs font-medium text-slate-100"
                            >
                              <ShieldCheck className="h-4 w-4 shrink-0 text-[#A3E635]" />
                              <span>{row}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <p className="mt-auto pt-4 text-center text-[10px] text-slate-500">
                        {mod.caption}
                      </p>
                    </div>
                  </PhoneFrame>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
