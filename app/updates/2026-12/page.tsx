import type { Metadata } from 'next'
import SiteFrame from '../../components/SiteFrame'
import ResearchWatchBrief from '../../components/ResearchWatchBrief'

export const metadata: Metadata = {
  title: 'December 2026 Research Updates: Consumer Action Dates',
  description: 'December publications and rechecks of official consumer-finance notices, with source links, implementation dates, exceptions and limitations.',
  alternates: { canonical: '/updates/2026-12' },
}

export default function DecemberUpdates() {
  return <SiteFrame><header style={{width:'min(1240px,calc(100% - 48px))',margin:'40px auto 0'}}><p>CredoNomics Research Desk</p><h1>December 2026 research bulletin</h1><p>December publications and rechecks of official notices. A scheduled effective date is distinguished from proof that every provider has completed operational implementation.</p><a href="/updates/2027-01">January 2027 research bulletin →</a> · <a href="/updates/2026-11">November research bulletin →</a></header><ResearchWatchBrief month="2026-12"/></SiteFrame>
}
