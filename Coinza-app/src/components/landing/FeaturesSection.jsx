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
    accent: 'text-[#F5C443] bg-[#F5C443]/12 border-[#F5C443]/30',
    description:
      'Enjoy casual games including Scratch Card, Spin & Win, Tic Tac Toe, Ball Bounce, and Bubble Shooter with 5 free plays per game each day.',
  },
  {
    title: 'Daily Rewards',
    icon: CalendarCheck2,
    accent: 'text-[#A3E635] bg-[#A3E635]/12 border-[#A3E635]/30',
    description:
      'Keep your streak going with the 7-Day Daily Loot Calendar and earn bonus game coins as you check in across consecutive days.',
  },
  {
    title: 'Daily Boosters',
    icon: Zap,
    accent: 'text-purple-300 bg-purple-500/15 border-purple-400/30',
    description:
      'Used your 5 free daily plays for a game? Unlock extra plays optionally through rewarded ads to keep playing and collecting coins.',
  },
  {
    title: 'Complete Tasks',
    icon: CheckSquare,
    accent: 'text-[#F5C443] bg-[#F5C443]/12 border-[#F5C443]/30',
    description:
      'Participate in available in-app tasks and daily play activities designed to make every session engaging and rewarding.',
  },
  {
    title: 'Rewarded Ads',
    icon: PlaySquare,
    accent: 'text-[#A3E635] bg-[#A3E635]/12 border-[#A3E635]/30',
    description:
      'Watch optional Google AdMob rewarded ads with server-side verification to unlock extra plays and eligible in-app rewards.',
  },
  {
    title: 'Track Your Coins',
    icon: Coins,
    accent: 'text-purple-300 bg-purple-500/15 border-purple-400/30',
    description:
      'Sign in with Google to sync your coin balance, daily streak progress, conversion records, and wallet transaction history securely.',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#A3E635]/30 bg-[#A3E635]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D9F99D]">
            Features
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Everything You Need to <span className="coinza-text-gold">Earn More</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Built for smooth casual gameplay and transparent coin tracking on Android devices.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="coinza-surface coinza-surface-hover flex flex-col rounded-2xl p-6"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${feature.accent}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{feature.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">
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
