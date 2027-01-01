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
            <span className="inline-flex items-center rounded-full border border-[#D4AF37]/45 bg-[#FDF9EC] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#9A7616]">
              Installation Guide
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#072E25] sm:text-3xl">
              How to Install COINZA
            </h2>
          </div>

          <ol className="mt-7 space-y-3.5">
            {installSteps.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-2xl border border-[#0D5C46]/10 bg-[#F4FAF7]/80 px-4 py-3.5 sm:items-center"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#0D5C46] to-[#072E25] text-xs font-extrabold tabular-nums text-[#F7E199] shadow-sm">
                  {index + 1}
                </span>
                <span className="text-sm font-medium leading-relaxed text-[#1F3A31] sm:text-[15px]">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[#D4AF37]/45 bg-[#FDF9EC] p-4">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7616]" />
            <p className="text-xs leading-relaxed text-[#0F2A22]/85 sm:text-sm">
              <strong className="font-bold text-[#072E25]">Security Note:</strong> Always install
              APK files only from the official COINZA website and review Android&apos;s security
              warnings before proceeding with installation.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
