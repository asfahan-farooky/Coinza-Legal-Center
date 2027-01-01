import { ShieldAlert } from 'lucide-react'

const installSteps = [
  'Tap the Download APK button.',
  'Wait for the APK download to complete.',
  'Open the downloaded APK file.',
  'If Android asks for permission, allow installation from that source.',
  'Follow the Android installation instructions.',
]

export function InstallInstructionsSection() {
  return (
    <section id="install" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="coinza-surface rounded-3xl p-6 sm:p-10">
          <div className="text-center sm:text-left">
            <span className="inline-flex items-center rounded-full border border-[#F5C443]/30 bg-[#F5C443]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FFE799]">
              Installation Guide
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              How to Install COINZA
            </h2>
          </div>

          <ol className="mt-7 space-y-3.5">
            {installSteps.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3.5 sm:items-center"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#F5C443]/40 bg-[#F5C443]/12 text-xs font-extrabold tabular-nums text-[#FFE799]">
                  {index + 1}
                </span>
                <span className="text-sm font-medium leading-relaxed text-slate-200 sm:text-[15px]">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[#A3E635]/30 bg-[#A3E635]/[0.08] p-4">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#A3E635]" />
            <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
              <strong className="font-bold text-[#D9F99D]">Security Note:</strong> Always install
              APK files only from the official COINZA website and review Android&apos;s security
              warnings before proceeding with installation.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
