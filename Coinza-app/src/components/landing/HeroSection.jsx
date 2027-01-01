import {
  ArrowDownRight,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { ApkDownloadButton } from '../ApkDownloadButton'
import { APP_CONFIG } from '../../config/appConfig'

const heroBadges = [
  { label: 'Android Application', icon: Smartphone },
  { label: 'APK Installation', icon: ShieldCheck },
  { label: 'Free to Download', icon: CheckCircle2 },
]

export function HeroSection() {
  const scrollToFeatures = () => {
    const el = document.getElementById('features')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8"
    >
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Left column */}
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#FDF9EC] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A7616] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Your Gaming Rewards Experience</span>
          </div>

          <h1 className="mt-6 text-3xl font-extrabold leading-[1.1] tracking-tight text-[#072E25] sm:text-5xl lg:text-[3.35rem]">
            PLAY GAMES.
            <br />
            COMPLETE TASKS.
            <br />
            <span className="coinza-text-emerald">EARN REWARDS.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#1F3A31]/85 sm:text-lg lg:mx-0">
            Discover exciting games, complete daily tasks, watch rewarded ads, and collect coins
            with {APP_CONFIG.appName}.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center lg:justify-start">
            <ApkDownloadButton label="Download COINZA APK" size="lg" variant="emerald" />
            <button
              type="button"
              onClick={scrollToFeatures}
              className="coinza-glass-pill inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base font-semibold text-[#072E25] transition hover:border-[#D4AF37]/70 hover:bg-white/80"
            >
              <span>Explore Features</span>
              <ArrowDownRight className="h-4 w-4 text-[#0D5C46]" />
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 lg:justify-start">
            {heroBadges.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F2A22]/80 sm:text-sm"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#0D5C46]" />
                  <span>{item.label}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right column — Android smartphone mockup with actual COINZA home screen */}
        <div className="flex justify-center lg:justify-end">
          <div className="coinza-float relative w-full max-w-[275px] sm:max-w-[300px]">
            {/* Subtle ambient emerald-gold glow behind phone */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-[#0D5C46]/20 via-[#D4AF37]/20 to-emerald-300/15 blur-2xl"
            />

            <div className="coinza-phone rounded-[2.6rem] p-2.5 sm:p-3">
              {/* Top speaker notch */}
              <div className="mx-auto mb-2 flex h-4 w-20 items-center justify-center rounded-full bg-black/55">
                <span className="h-1 w-9 rounded-full bg-white/25" />
              </div>

              {/* Actual app screenshot */}
              <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-white">
                <img
                  src="/screenshots/home.jpg"
                  alt="COINZA Android app home screen featuring COINZA Vault, Scratch & Win, and Spin & Win"
                  className="block h-auto w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
