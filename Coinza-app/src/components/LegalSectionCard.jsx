import { Mail } from 'lucide-react'

function RichParts({ parts }) {
  return parts.map((part, idx) => {
    if (part.code) {
      return (
        <code key={idx} className="coinza-code">
          {part.text}
        </code>
      )
    }
    if (part.bold) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.text}
        </strong>
      )
    }
    return <span key={idx}>{part.text}</span>
  })
}

export function LegalSectionCard({ section }) {
  return (
    <section id={section.id} className="coinza-card rounded-2xl p-5 sm:p-7">
      <div className="mb-4 flex items-start gap-3.5 sm:items-center">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#F5C443]/45 bg-[#F5C443]/15 text-xs font-extrabold tabular-nums text-[#FFE799] shadow-sm">
          {section.number}
        </span>
        <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
          {section.title}
        </h2>
      </div>

      <div className="space-y-3.5 pl-0 text-[15px] leading-relaxed text-slate-300 sm:pl-[2.875rem]">
        {section.blocks.map((block, index) => {
          if (block.type === 'paragraph') {
            return (
              <p key={index}>
                <RichParts parts={block.parts} />
              </p>
            )
          }

          if (block.type === 'list') {
            return (
              <ul key={index} className="space-y-2.5">
                {block.items.map((itemParts, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-[#F5C443] to-[#A3E635]"
                    />
                    <span className="min-w-0 flex-1">
                      <RichParts parts={itemParts} />
                    </span>
                  </li>
                ))}
              </ul>
            )
          }

          if (block.type === 'contact') {
            return (
              <div key={index} className="space-y-3.5">
                <p>{block.intro}</p>
                <a
                  href={`mailto:${block.email}`}
                  className="inline-flex max-w-full items-center gap-3 rounded-xl border border-[#F5C443]/40 bg-[#F5C443]/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-[#F5C443]/70 hover:bg-[#F5C443]/15"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5C443] text-[#17152B]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 truncate">
                    <span className="mr-1.5 font-medium text-slate-300">Email:</span>
                    <span className="underline decoration-[#F5C443]/70 underline-offset-2">
                      {block.email}
                    </span>
                  </span>
                </a>
              </div>
            )
          }

          return null
        })}
      </div>
    </section>
  )
}
