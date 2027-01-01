import { useEffect, useState } from 'react'
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Expand,
  Gamepad2,
  ShieldCheck,
  Wallet,
  X,
} from 'lucide-react'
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

function PhoneFrame({ children, title, priority = false, onOpen }) {
  const frameClass = `coinza-phone relative w-full max-w-[270px] rounded-[2.2rem] p-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
    priority
      ? 'ring-2 ring-[#D4AF37]/80 shadow-[0_32px_60px_-20px_rgba(7,46,37,0.58),0_0_28px_-8px_rgba(212,175,55,0.45)] md:scale-[1.03]'
      : ''
  }`

  const inner = (
    <>
      <div className="mx-auto mb-2 flex h-4 w-20 items-center justify-center rounded-full bg-black/55">
        <span className="h-1 w-8 rounded-full bg-white/25" />
      </div>
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-white">
        {children}
        {onOpen && (
          <span
            aria-hidden="true"
            className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#072E25]/70 text-[#F7E199] backdrop-blur-md transition-all duration-200 group-hover:scale-110 group-hover:bg-[#072E25]/90"
          >
            <Expand className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
    </>
  )

  return (
    <div className="flex flex-col items-center">
      {onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`View full ${title} screenshot`}
          className={`${frameClass} group cursor-pointer text-left hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]`}
        >
          {inner}
        </button>
      ) : (
        <div className={frameClass}>{inner}</div>
      )}

      {title && (
        <div className="mt-4 flex flex-col items-center gap-1.5">
          <p className="text-center text-sm font-bold text-[#072E25]">{title}</p>
          {priority && (
            <span className="inline-flex items-center rounded-full border border-[#D4AF37]/50 bg-[#FDF9EC] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9A7616]">
              Featured
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export function AppPreviewSection() {
  const hasRealScreenshots = APP_SCREENSHOTS.length > 0
  const [selectedIndex, setSelectedIndex] = useState(null)

  const closeModal = () => setSelectedIndex(null)

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + APP_SCREENSHOTS.length) % APP_SCREENSHOTS.length
    )
  }

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % APP_SCREENSHOTS.length
    )
  }

  useEffect(() => {
    if (selectedIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null)
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + APP_SCREENSHOTS.length) % APP_SCREENSHOTS.length
        )
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % APP_SCREENSHOTS.length
        )
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex])

  const activeShot = selectedIndex !== null ? APP_SCREENSHOTS[selectedIndex] : null

  return (
    <section id="preview" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#0D5C46]/20 bg-[#0D5C46]/[0.07] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0D5C46]">
            App Preview
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#072E25] sm:text-4xl">
            Explore the <span className="coinza-text-emerald">{APP_CONFIG.appName}</span> Experience
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#1F3A31]/80 sm:text-base">
            {hasRealScreenshots
              ? 'Tap any screenshot to view the full image.'
              : 'A clean overview of the core modules available inside the COINZA Android app.'}
          </p>
        </div>

        {hasRealScreenshots ? (
          <>
            {/* Mobile: Play Store-style horizontal swipe carousel | Tablet/Desktop: Grid */}
            <div className="coinza-no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 pt-2 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 md:pb-0 md:pt-0 lg:grid-cols-3">
              {APP_SCREENSHOTS.map((shot, index) => (
                <div
                  key={shot.src}
                  className="w-[70vw] max-w-[260px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
                >
                  <PhoneFrame
                    title={shot.title}
                    priority={shot.priority}
                    onOpen={() => setSelectedIndex(index)}
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt || shot.title}
                      className="block h-auto w-full object-cover object-top"
                      loading="lazy"
                    />
                  </PhoneFrame>
                </div>
              ))}
            </div>

            <p className="mt-1 text-center text-xs font-medium text-[#0D5C46]/70 md:hidden">
              ← Swipe to explore screenshots →
            </p>
          </>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {modulePreviews.map((mod) => {
              const Icon = mod.icon
              return (
                <div key={mod.id} className="flex flex-col items-center">
                  <PhoneFrame title={mod.label}>
                    <div className="flex min-h-[340px] flex-col bg-[#F4FAF7] p-4">
                      <div className="flex items-center justify-between border-b border-[#0D5C46]/10 pb-3">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D5C46] text-[#F7E199]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="text-xs font-bold text-[#072E25]">
                            {APP_CONFIG.appName}
                          </span>
                        </div>
                        <span className="rounded-full bg-[#0D5C46]/10 px-2 py-0.5 text-[10px] font-semibold text-[#0D5C46]">
                          Module
                        </span>
                      </div>

                      {mod.items && (
                        <div className="mt-4 space-y-2">
                          {mod.items.map((game) => (
                            <div
                              key={game}
                              className="flex items-center justify-between rounded-xl border border-[#0D5C46]/10 bg-white px-3 py-2.5 text-xs font-semibold text-[#072E25]"
                            >
                              <span>{game}</span>
                              <span className="rounded bg-[#0D5C46]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#0D5C46]">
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
                                  ? 'col-span-2 border-[#D4AF37]/50 bg-[#FDF9EC] text-[#9A7616]'
                                  : 'border-[#0D5C46]/10 bg-white text-[#072E25]'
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
                              className="flex items-center gap-2.5 rounded-xl border border-[#0D5C46]/10 bg-white px-3 py-3 text-xs font-medium text-[#072E25]"
                            >
                              <ShieldCheck className="h-4 w-4 shrink-0 text-[#0D5C46]" />
                              <span>{row}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <p className="mt-auto pt-4 text-center text-[10px] text-[#0F2A22]/60">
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

      {/* Fullscreen Lightbox Viewer */}
      {activeShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#072E25]/85 p-4 backdrop-blur-md transition-opacity duration-200"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close full screenshot view"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Prev button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              showPrev()
            }}
            aria-label="Previous screenshot"
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25 active:scale-95 sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Image container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] flex-col items-center gap-3"
          >
            <img
              src={activeShot.src}
              alt={activeShot.alt || activeShot.title}
              className="max-h-[78vh] w-auto max-w-[84vw] rounded-2xl border border-[#D4AF37]/45 bg-black/20 object-contain shadow-2xl"
            />
            <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md sm:text-sm">
              <span>{activeShot.title}</span>
              <span className="text-[#F7E199]">
                {selectedIndex + 1} / {APP_SCREENSHOTS.length}
              </span>
            </div>
          </div>

          {/* Next button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              showNext()
            }}
            aria-label="Next screenshot"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25 active:scale-95 sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  )
}
