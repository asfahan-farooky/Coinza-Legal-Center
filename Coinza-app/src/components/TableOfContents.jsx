import { useEffect, useState } from 'react'
import { ChevronDown, List } from 'lucide-react'

export function TableOfContents({ sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id || '')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: 0,
      }
    )

    sections.forEach((section) => {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  const handleClick = (id) => {
    setActiveId(id)
    setMobileOpen(false)
  }

  return (
    <aside className="no-print lg:sticky lg:top-24 lg:self-start">
      {/* Mobile collapsible TOC */}
      <div className="coinza-card rounded-2xl lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between px-4 py-3.5 text-left"
        >
          <span className="inline-flex items-center gap-2 text-sm font-bold text-[#072E25]">
            <List className="h-4 w-4 text-[#0D5C46]" />
            <span>Table of Contents</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#0D5C46] transition-transform duration-200 ${
              mobileOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {mobileOpen && (
          <nav
            aria-label="Table of contents"
            className="border-t border-[#0D5C46]/10 px-2 py-2"
          >
            <ul className="space-y-0.5">
              {sections.map((section) => {
                const isActive = activeId === section.id
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={() => handleClick(section.id)}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition ${
                        isActive
                          ? 'bg-[#0D5C46]/10 font-semibold text-[#0D5C46]'
                          : 'text-[#0F2A22]/75 hover:bg-[#0D5C46]/5 hover:text-[#072E25]'
                      }`}
                    >
                      <span className="text-xs font-bold tabular-nums text-[#B88E1E]">
                        {section.number}
                      </span>
                      <span className="truncate">{section.title}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}
      </div>

      {/* Desktop sticky TOC */}
      <div className="coinza-card hidden rounded-2xl p-5 lg:block">
        <div className="mb-3.5 flex items-center gap-2 border-b border-[#0D5C46]/10 pb-3">
          <List className="h-4 w-4 text-[#0D5C46]" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#072E25]">
            On This Page
          </h2>
        </div>

        <nav aria-label="Table of contents">
          <ul className="space-y-1">
            {sections.map((section) => {
              const isActive = activeId === section.id
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={() => handleClick(section.id)}
                    className={`group flex items-start gap-2.5 rounded-xl px-2.5 py-2 text-[13px] leading-snug transition-all ${
                      isActive
                        ? 'bg-[#0D5C46]/10 font-semibold text-[#072E25] ring-1 ring-[#0D5C46]/15'
                        : 'text-[#0F2A22]/70 hover:bg-[#0D5C46]/5 hover:text-[#072E25]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 text-[11px] font-bold tabular-nums ${
                        isActive
                          ? 'text-[#0D5C46]'
                          : 'text-[#B88E1E]/85 group-hover:text-[#0D5C46]'
                      }`}
                    >
                      {section.number}
                    </span>
                    <span>{section.title}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </aside>
  )
}
