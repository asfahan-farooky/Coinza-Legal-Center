import { TERMS_AND_CONDITIONS } from '../data/legalContent'
import { LegalDocumentPage } from './LegalDocumentPage'

export function TermsPage() {
  return (
    <LegalDocumentPage
      doc={TERMS_AND_CONDITIONS}
      relatedLink={{
        to: '/privacy-policy',
        label: 'Privacy Policy — Coinza',
      }}
    />
  )
}
