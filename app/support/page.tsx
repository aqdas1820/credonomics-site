import Link from 'next/link'
import { LifeBuoy, Mail, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import SiteFrame from '../components/SiteFrame'
import styles from '../core-v4.module.css'
import supportStyles from './support.module.css'

const SUPPORT_FORM_URL = 'https://credonomics.zohodesk.in/portal/en/newticket'

export const metadata = {
  title: 'Support',
  description: 'Raise a CredoNomics support request and get a case ID with an email acknowledgement.',
  alternates: { canonical: '/support' },
}

export default function SupportPage() {
  return (
    <SiteFrame>
      <section className={`${styles.wrap} ${styles.pageHero}`}>
        <div className={styles.breadcrumbs}><Link href="/">Home</Link><span>/</span><span>Support</span></div>
        <span className={styles.pageKicker}><LifeBuoy size={14} /> Customer support</span>
        <h1>Raise a request, <span>get a case ID.</span></h1>
        <p className={styles.pageHeroLead}>
          Submit the form below and a case ID is created for your request. You will receive an
          acknowledgement by email, and our team will respond within 2 working days. Please quote
          your case ID in future communication. Never share OTPs, passwords, PINs or CVVs in the form.
        </p>
      </section>

      <section className={`${styles.wrap} ${styles.pageBody}`}>
        <div className={supportStyles.formPanel}>
          <div className={supportStyles.formHeader}>
            <div>
              <h2>Support request form</h2>
              <p>Fill in your name, email, subject and a clear description of the issue. Attachments are supported.</p>
            </div>
            <a
              className={supportStyles.openFormLink}
              href={SUPPORT_FORM_URL}
              target="_blank"
              rel="noreferrer"
            >
              Open support form ↗
            </a>
          </div>
          <iframe
            className={supportStyles.formFrame}
            src={SUPPORT_FORM_URL}
            title="CredoNomics support request form"
            loading="lazy"
          />
          <p className={supportStyles.formFallback}>
            If the form does not load here, use the{' '}
            <a href={SUPPORT_FORM_URL} target="_blank" rel="noreferrer">Open support form</a>{' '}
            link above — it opens the same form in a new tab.
          </p>
        </div>

        <div className={styles.contactGrid}>
          <a className={styles.contactCard} href="mailto:support@credonomics.in">
            <span className={styles.iconTile}><Mail size={21} /></span>
            <small>Email</small><h2>support@credonomics.in</h2>
            <p>Prefer email? Write to us and mention your case ID if you already have one.</p>
            <strong>Send email →</strong>
          </a>
          <a className={styles.contactCard} href="tel:+912562455327">
            <span className={styles.iconTile}><Phone size={21} /></span>
            <small>Phone</small><h2>02562 455327</h2>
            <p>General CredoNomics contact number.</p>
            <strong>Call →</strong>
          </a>
          <a
            className={styles.contactCard}
            href="https://wa.me/919209621820?text=Hello%20CredoNomics%2C%20I%20need%20help"
            target="_blank"
            rel="noreferrer"
          >
            <span className={styles.iconTile}><MessageCircle size={21} /></span>
            <small>WhatsApp</small><h2>92096 21820</h2>
            <p>Message CredoNomics support on WhatsApp.</p>
            <strong>Chat on WhatsApp ↗</strong>
          </a>
        </div>

        <div className={styles.notice}>
          <ShieldCheck size={22} aria-hidden="true" />
          <div>
            <h2>Before you submit</h2>
            <p>
              Never share OTPs, passwords, PINs, CVVs or complete card numbers — CredoNomics will
              never ask for them. For complaints and escalation, see our{' '}
              <Link href="/grievance-redressal">Customer Support &amp; Grievance Redressal</Link> process.
              How we handle your details is explained in the <Link href="/privacy">Privacy Policy</Link>,
              and our official channels are listed on the <Link href="/official">official identity</Link> page.
            </p>
          </div>
        </div>
      </section>
    </SiteFrame>
  )
}
