import type { Metadata } from 'next'
import SiteFrame from '../components/SiteFrame'
import styles from '../core-v4.module.css'

export const metadata: Metadata = {
  title: 'Research Updates',
  description: 'Monthly CredoNomics research bulletins: source-checked consumer-finance updates with publication, verification and action dates.',
  alternates: { canonical: '/updates' },
}

const bulletins = [
  { href: '/updates/2026-12', label: 'December 2026 research bulletin', detail: 'December publications and rechecks of official consumer-finance notices, with implementation dates, exceptions and limitations.' },
  { href: '/updates/2026-11', label: 'November 2026 research bulletin', detail: 'November publications and updated consumer-finance guides, with official sources, verification dates and limits.' },
  { href: '/updates/2026-10', label: 'October 2026 research bulletin', detail: 'October publications and the 23 October baseline; later guide updates retain their own verification dates.' },
]

export default function UpdatesPage() {
  return (
    <SiteFrame>
      <section className={`${styles.wrap} ${styles.pageHero}`}>
        <div className={styles.breadcrumbs}><a href="/">Home</a><span>/</span><span>Research updates</span></div>
        <span className={styles.pageKicker}>CredoNomics Research Desk</span>
        <h1>Monthly research <span>bulletins.</span></h1>
        <p className={styles.pageHeroLead}>Each bulletin collects the guides published or rechecked in that month. A scheduled effective date is distinguished from proof that every provider has completed operational implementation.</p>
      </section>
      <section className={`${styles.wrap} ${styles.pageBody}`}>
        <div className={styles.policyGrid}>
          {bulletins.map((bulletin) => (
            <article className={styles.policyCard} key={bulletin.href}>
              <h2><a href={bulletin.href}>{bulletin.label}</a></h2>
              <p>{bulletin.detail}</p>
              <p><a href={bulletin.href}>Open bulletin →</a></p>
            </article>
          ))}
        </div>
      </section>
    </SiteFrame>
  )
}
