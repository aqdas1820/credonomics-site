import { Instagram, Mail, Phone, ShieldCheck } from 'lucide-react'
import { siteIdentity } from '../data/site-identity'
import SiteFrame from '../components/SiteFrame'
import styles from '../core-v4.module.css'

export const metadata = {
  title: 'Contact',
  description: 'Official CredoNomics contact channels.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <SiteFrame>
      <section className={`${styles.wrap} ${styles.pageHero}`}>
        <div className={styles.breadcrumbs}><a href="/">Home</a><span>/</span><span>Contact</span></div>
        <span className={styles.pageKicker}><Mail size={14}/> Official channels</span>
        <h1>Research question, correction or <span>website feedback?</span></h1>
        <p className={styles.pageHeroLead}>Use the official channels below. Never send banking passwords, OTPs, PINs, CVVs or other authentication credentials.</p>
      </section>

      <section className={`${styles.wrap} ${styles.pageBody}`}>
        <div className={styles.contactGrid}>
          <a className={styles.contactCard} href="https://www.instagram.com/credonomics.in/" target="_blank" rel="noreferrer">
            <span className={styles.iconTile}><Instagram size={21}/></span>
            <small>Official Instagram</small><h2>@credonomics.in</h2><p>Updates, educational posts and CredoNomics announcements.</p><strong>Open Instagram ↗</strong>
          </a>
          <a className={styles.contactCard} href="mailto:hello@credonomics.in">
            <span className={styles.iconTile}><Mail size={21}/></span>
            <small>Email</small><h2>hello@credonomics.in</h2><p>Research corrections, website feedback and general enquiries.</p><strong>Send email →</strong>
          </a>
          <a className={styles.contactCard} href="tel:+912562455327">
            <span className={styles.iconTile}><Phone size={21}/></span>
            <small>Phone</small><h2>02562 455327</h2><p>General CredoNomics contact number.</p><strong>Call →</strong>
          </a>
        </div>

        <div className={styles.notice}>
          <ShieldCheck size={22} aria-hidden="true" />
          <div>
            <h2>Registered business &amp; contact details</h2>
            <p><strong>Registered business name:</strong> {siteIdentity.alternateName} · Dhule, Maharashtra, India.</p>
            <p><strong>Business support email:</strong> <a href={`mailto:${siteIdentity.registeredBusinessEmail}`}>{siteIdentity.registeredBusinessEmail}</a></p>
            <p>Legal ownership and KYC documents are provided privately to regulated payment and verification partners. Sensitive personal KYC identifiers are not used as public customer-support contact data.</p>
            <p>For customer support and payment issues, please use our <a href="/support">support form</a> — submitting it creates a case ID and you will receive an acknowledgement by email. You can also write to <a href="mailto:support@credonomics.in">support@credonomics.in</a>. <a href="/official">See our official business identity</a>.</p>
          </div>
        </div>
      </section>
    </SiteFrame>
  )
}
