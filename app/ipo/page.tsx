import type { Metadata } from 'next'
import SiteFrame from '../components/SiteFrame'
import { pageMetadata } from '../seo/site'
import IPODashboardClient from './IPODashboardClient'
import { getPublicIpos } from '../data/ipo-public'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = pageMetadata({
  title: 'IPO Intelligence Dashboard',
  description:
    'Track current and upcoming Indian IPOs, Mainboard and SME issues, price bands, important dates and CredoNomics primary-market research.',
  path: '/ipo',
  openGraphTitle: 'CredoNomics IPO Intelligence Dashboard',
  openGraphDescription:
    'Current IPOs, upcoming issues, Mainboard and SME research, calendars and primary-market intelligence.',
})

export default async function IPOPage({ searchParams: searchParamsPromise }: { searchParams?: Promise<{ view?: string }> }) {
  const searchParams = await searchParamsPromise;
  const records = getPublicIpos()
  const initialView = ['open', 'upcoming', 'closed', 'listed'].includes(searchParams?.view || '')
    ? searchParams?.view as 'open' | 'upcoming' | 'closed' | 'listed'
    : 'open'
  const collectionPage = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'CredoNomics IPO Intelligence Dashboard',
    url: 'https://www.credonomics.in/ipo',
    description:
      'Indian IPO intelligence, current and upcoming public issues, Mainboard and SME research.',
    isPartOf: {
      '@type': 'WebSite',
      name: 'CredoNomics',
      url: 'https://www.credonomics.in',
    },
  }

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.credonomics.in/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'IPO Intelligence',
        item: 'https://www.credonomics.in/ipo',
      },
    ],
  }

  return (
    <SiteFrame>
      <IPODashboardClient records={records} initialView={initialView} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionPage),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbs),
        }}
      />
    </SiteFrame>
  )
}
