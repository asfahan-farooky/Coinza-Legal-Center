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
        <strong key={idx} className="font-semibold text-[#072E25]">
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
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#0D5C46] to-[#072E25] text-xs font-extrabold tabular-nums text-[#F7E199] shadow-sm">
          {section.number}
        </span>
        <h2 className="text-lg font-bold tracking-tight text-[#072E25] sm:text-xl">
          {section.title}
        </h2>
      </div>

      <div className="space-y-3.5 pl-0 text-[15px] leading-relaxed text-[#1F3A31]/90 sm:pl-[2.875rem]">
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
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#0D5C46]"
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
                  className="inline-flex max-w-full items-center gap-3 rounded-xl border border-[#D4AF37]/45 bg-gradient-to-r from-[#F0FAF6] to-[#FDF9EC] px-4 py-3 text-sm font-semibold text-[#072E25] transition hover:border-[#D4AF37] hover:shadow-sm"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0D5C46] text-[#F7E199]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 truncate">
                    <span className="mr-1.5 font-medium text-[#0F2A22]/70">Email:</span>
                    <span className="underline decoration-[#D4AF37]/70 underline-offset-2">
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
