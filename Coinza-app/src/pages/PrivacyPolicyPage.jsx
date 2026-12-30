import { PRIVACY_POLICY } from '../data/legalContent'
import { LegalDocumentPage } from './LegalDocumentPage'

export function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      doc={PRIVACY_POLICY}
      relatedLink={{
        to: '/terms',
        label: 'Terms & Conditions — Coinza',
      }}
    />
  )
}
