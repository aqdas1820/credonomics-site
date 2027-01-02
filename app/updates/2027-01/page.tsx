import type { Metadata } from 'next'
import SiteFrame from '../../components/SiteFrame'
import ResearchWatchBrief from '../../components/ResearchWatchBrief'

export const metadata: Metadata = {
  title: 'January 2027 Research Updates: Consumer Finance and Banking',
  description: 'January 2027 source-checked consumer-finance updates, with announcement and effective dates, bank-category scope, practical actions and limitations.',
  alternates: { canonical: '/updates/2027-01' },
}

export default function JanuaryUpdates() {
  return <SiteFrame><header style={{width:'min(1240px,calc(100% - 48px))',margin:'40px auto 0'}}><p>CredoNomics Research Desk</p><h1>January 2027 research bulletin</h1><p>January publications and rechecks of official consumer-finance notices. Announcement dates, effective dates and checked dates are kept distinct; separate bank-category rules and unresolved wording are not generalised.</p><a href="/updates/2026-12">December 2026 research bulletin →</a></header><ResearchWatchBrief month="2027-01"/></SiteFrame>
}
