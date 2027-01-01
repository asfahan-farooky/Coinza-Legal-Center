import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, FileText } from 'lucide-react'
import { HeroBanner } from '../components/HeroBanner'
import { TableOfContents } from '../components/TableOfContents'
import { LegalSectionCard } from '../components/LegalSectionCard'

export function LegalDocumentPage({ doc, relatedLink }) {
  useEffect(() => {
    document.title = doc.title
  }, [doc.title])

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="no-print mb-4 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm font-semibold text-[#FFE799] transition hover:bg-white/[0.07]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      <HeroBanner
        eyebrow="Legal Document"
        title={doc.title}
        subtitle={doc.subtitle}
        effectiveDate={doc.effectiveDate}
        appName={doc.appName}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
        <TableOfContents sections={doc.sections} />

        <article className="space-y-4 sm:space-y-5">
          {doc.sections.map((section) => (
            <LegalSectionCard key={section.id} section={section} />
          ))}

          {/* Cross-link card at bottom */}
          {relatedLink && (
            <div className="no-print coinza-card mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:p-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5C443]/40 bg-[#F5C443]/15 text-[#FFE799]">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#F5C443]">
                    Related Document
                  </p>
                  <p className="text-base font-bold text-white">{relatedLink.label}</p>
                </div>
              </div>
              <Link
                to={relatedLink.to}
                className="coinza-btn-gold inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
              >
                <span>View Document</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </article>
      </div>
    </div>
  )
}
