import {
  CalendarCheck2,
  CheckSquare,
  Coins,
  Gamepad2,
  PlaySquare,
  Zap,
} from 'lucide-react'

const features = [
  {
    title: 'Play & Earn',
    icon: Gamepad2,
    description:
      '5 casual games including Scratch Card, Spin & Win, Tic Tac Toe, Ball Bounce, and Bubble Shooter.',
  },
  {
    title: 'Daily Rewards',
    icon: CalendarCheck2,
    description:
      'Keep your streak alive with the 7-Day Daily Loot Calendar and earn bonus game coins.',
  },
  {
    title: 'Daily Boosters',
    icon: Zap,
    description:
      'Unlock extra plays via optional rewarded ads after using 5 free daily plays per game.',
  },
  {
    title: 'Complete Tasks',
    icon: CheckSquare,
    description:
      'Join available in-app tasks and daily play activities to keep every session rewarding.',
  },
  {
    title: 'Rewarded Ads',
    icon: PlaySquare,
    description:
      'Watch optional Google AdMob rewarded ads with server-side verification for extra plays.',
  },
  {
    title: 'Track Your Coins',
    icon: Coins,
    description:
      'Sign in with Google to sync your coin balance, streaks, and wallet history securely.',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="px-4 py-12 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#0D5C46]/20 bg-[#0D5C46]/[0.07] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0D5C46]">
            Features
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#072E25] sm:mt-4 sm:text-4xl">
            Everything You Need to <span className="coinza-text-emerald">Earn More</span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#1F3A31]/80 sm:mt-3 sm:text-base">
            Built for smooth casual gameplay and transparent coin tracking on Android devices.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="coinza-surface coinza-surface-hover flex flex-col rounded-2xl p-4 sm:p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#0D5C46] to-[#072E25] text-[#F7E199] shadow-sm sm:h-12 sm:w-12">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <h3 className="mt-3.5 text-sm font-bold leading-snug text-[#072E25] sm:mt-5 sm:text-lg">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#1F3A31]/80 sm:mt-2.5 sm:text-sm">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
