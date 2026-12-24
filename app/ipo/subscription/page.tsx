import { BarChart3, Database, ExternalLink } from 'lucide-react'
import SiteFrame from '../../components/SiteFrame'
import { getPublicIpos } from '../../data/ipo-public'
import styles from '../../core-v4.module.css'
import local from '../ipo.module.css'
import IpoSubnav from '../components/IpoSubnav'
import { formatIpoDate, formatSubscription } from '../lib/format'
import { ipoStatusLabel } from '../../../src/domain/ipo/display-status'

const NOT_REPORTED = 'Not in source data'

function category(value?: number) {
  return value === undefined ? NOT_REPORTED : formatSubscription(value)
}

function asOf(value?: string) {
  if (!value) return 'As-of time not in source data'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return formatIpoDate(value)
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true,
  }).format(date) + ' IST'
}

export const metadata = {
  title: 'IPO Subscription Status',
  description: 'QIB, NII and retail IPO subscription data from normalized source-backed CredoNomics IPO records.',
  alternates: { canonical: '/ipo/subscription' },
}
export const dynamic = 'force-dynamic'

export default function SubscriptionPage() {
  const records = getPublicIpos().filter((ipo) => ipo.subscription && (
    ipo.subscription.total !== undefined ||
    ipo.subscription.qib !== undefined ||
    ipo.subscription.nii !== undefined ||
    ipo.subscription.retail !== undefined
  ))
  const missingCategorySplit = records.some((ipo) => ipo.subscription?.qib === undefined
    && ipo.subscription?.sNii === undefined && ipo.subscription?.bNii === undefined
    && ipo.subscription?.retail === undefined)
  const missingAllotmentOrListing = records.some((ipo) => !ipo.issue.allotmentDate || !ipo.issue.listingDate)

  return (
    <SiteFrame>
      <section className={`${styles.wrap} ${styles.pageHero} ${local.compactHero}`}>
        <div className={styles.breadcrumbs}><a href="/">Home</a><span>/</span><a href="/ipo">IPO Intelligence</a><span>/</span><span>Subscription</span></div>
        <span className={styles.pageKicker}><BarChart3 size={14}/> Separate market-demand layer</span>
        <h1>IPO Subscription</h1>
        <p className={styles.pageHeroLead}>Subscription demand is displayed separately from the CredoNomics fundamental Data Score. Each total is shown with the source and as-of time recorded for that issue; category figures appear only where the source data contains them.</p>
      </section>

      <IpoSubnav active="Subscription"/>

      <section className={`${styles.wrap} ${styles.pageBody} ${local.shell}`}>
        {records.length ? (
          <>
          <div className={local.subscriptionTable}>
            <div><span>IPO</span><span>QIB</span><span>sNII</span><span>bNII</span><span>Retail</span><span>Total</span><span>Source · as of</span></div>
            {records.map((ipo) => (
              <div key={ipo.slug}>
                <a href={`/ipo/${ipo.slug}`}><b>{ipo.companyName}</b><small>{ipo.marketSegment} · {ipoStatusLabel(ipo.status)}{ipo.issue.closeDate ? ` · ${ipo.status === 'closed' || ipo.status === 'listed' ? 'closed' : 'closes'} ${formatIpoDate(ipo.issue.closeDate)}` : ''}</small></a>
                <strong>{category(ipo.subscription?.qib)}</strong>
                <strong>{category(ipo.subscription?.sNii)}</strong>
                <strong>{category(ipo.subscription?.bNii)}</strong>
                <strong>{category(ipo.subscription?.retail)}</strong>
                <strong>{category(ipo.subscription?.total)}</strong>
                <span>{ipo.sources[0]?.label ?? 'Source not labelled in record'} · {asOf(ipo.subscription?.updatedAt)} {ipo.subscription?.sourceUrl && <a href={ipo.subscription.sourceUrl} target="_blank" rel="noreferrer">Source <ExternalLink size={11}/></a>}</span>
              </div>
            ))}
          </div>
          {missingCategorySplit && <p>For the issue(s) above, the source record contains a total subscription multiple only. The QIB / sNII / bNII / retail split is not in the source data, so no category figure is shown or estimated.</p>}
          {missingAllotmentOrListing && <p>Allotment and/or listing dates are not in the current source records for the issue(s) above; they are not estimated here. See the <a href="/ipo/calendar">IPO calendar</a> for the dates that are on record.</p>}
          </>
        ) : (
          <div className={local.explorerEmpty}><Database size={27}/><div><h2>No source-backed subscription rows yet.</h2><p>Subscription multiples will appear only when a reliable source has been normalized; they will remain outside the fundamental Data Score.</p></div></div>
        )}
      </section>
    </SiteFrame>
  )
}
