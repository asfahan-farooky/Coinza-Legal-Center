import { Download, Gamepad2, Smartphone } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Download COINZA APK',
    description:
      'Tap the Download APK button on this official website to save the COINZA Android installation file to your device.',
    icon: Download,
  },
  {
    number: '02',
    title: 'Install on Your Android Device',
    description:
      'Open the downloaded APK file, allow installation from your browser if prompted, and complete the Android setup.',
    icon: Smartphone,
  },
  {
    number: '03',
    title: 'Play, Complete Tasks & Collect',
    description:
      'Sign in with Google, explore available games and tasks, and collect rewards according to the app’s rules.',
    icon: Gamepad2,
  },
]

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#F5C443]/30 bg-[#F5C443]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FFE799]">
            How It Works
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Start Earning in <span className="text-[#A3E635]">3 Simple Steps</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Getting started with COINZA takes only a few minutes on any supported Android phone.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="coinza-surface relative flex flex-col rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F5C443]/40 bg-gradient-to-br from-[#F5C443]/20 to-purple-500/20 text-[#FFE799]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-3xl font-black tracking-tight text-white/15">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">
                  {step.description}
                </p>

                {index < steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 top-1/2 hidden h-0.5 w-6 -translate-y-1/2 bg-gradient-to-r from-[#F5C443]/50 to-transparent md:block"
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
