import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { APP_CONFIG } from '../../config/appConfig'

const faqs = [
  {
    question: 'What is COINZA?',
    answer:
      'COINZA is a casual gaming and rewards Android mobile application. You can sign in with your Google account, play built-in casual games, keep a 7-day daily streak, and track your in-app coins.',
  },
  {
    question: 'Is COINZA free to download?',
    answer:
      'Yes, downloading the COINZA Android APK from this official website is free.',
  },
  {
    question: 'How can I install COINZA?',
    answer:
      'Tap the Download APK button, wait for the download to finish, open the APK file from your Downloads folder, allow installation from that source if Android prompts you, and follow the on-screen instructions.',
  },
  {
    question: 'Is COINZA available on Android?',
    answer:
      'Yes, COINZA is built as an Android mobile application distributed via APK installation.',
  },
  {
    question: 'How do I earn coins?',
    answer:
      'You can collect in-app game coins by playing available games (Scratch Card, Spin & Win, Tic Tac Toe, Ball Bounce, and Bubble Shooter), checking in on the 7-Day Daily Loot Calendar, and optionally watching verified rewarded ads for extra plays after using your 5 free daily plays per game. COINZA is a casual entertainment and rewards app, not a guaranteed income source.',
  },
  {
    question: 'How can I contact support?',
    answer: `For support, withdrawal inquiries, or legal questions, email us at ${APP_CONFIG.supportEmail}.`,
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index))
  }

  return (
    <section id="faq" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#0D5C46]/20 bg-[#0D5C46]/[0.07] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0D5C46]">
            FAQ
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#072E25] sm:text-4xl">
            Frequently Asked <span className="coinza-text-emerald">Questions</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#1F3A31]/80 sm:text-base">
            Quick answers about downloading, installing, and using COINZA on Android.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-panel-${index}`
            const triggerId = `faq-trigger-${index}`

            return (
              <div
                key={faq.question}
                className={`coinza-surface overflow-hidden rounded-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? 'border-[#D4AF37]/60 shadow-[0_16px_36px_-18px_rgba(7,46,37,0.28)]'
                    : 'hover:border-[#D4AF37]/35'
                }`}
              >
                <button
                  id={triggerId}
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-white/35 sm:px-6 sm:py-5"
                >
                  <span className="text-sm font-bold text-[#072E25] sm:text-base">
                    {faq.question}
                  </span>
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? 'bg-[#0D5C46] text-[#F7E199] rotate-180'
                        : 'bg-[#0D5C46]/[0.08] text-[#0D5C46]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {/* Smooth CSS Grid height + opacity collapse/expand */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`border-t border-[#0D5C46]/10 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-[#1F3A31]/85 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 ${
                        isOpen ? 'translate-y-0' : '-translate-y-1.5'
                      }`}
                    >
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
