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
          <span className="inline-flex items-center rounded-full border border-purple-400/35 bg-purple-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-purple-200">
            FAQ
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Frequently Asked <span className="coinza-text-gold">Questions</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Quick answers about downloading, installing, and using COINZA on Android.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.question}
                className={`coinza-surface overflow-hidden rounded-2xl transition-colors ${
                  isOpen ? 'border-[#F5C443]/40' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="text-sm font-bold text-white sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#F5C443] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-white/[0.07] px-5 pb-5 pt-3.5 text-sm leading-relaxed text-slate-300 sm:px-6">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
