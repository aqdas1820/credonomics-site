'use client'

import { ArrowUpRight, FileText } from 'lucide-react'
import { latestReport } from '../data/reports'
import styles from './latest-report-banner.module.css'

export default function LatestReportBanner() {
  return (
    <section className={styles.banner} aria-label={`${latestReport.edition} research publication`}>
      <div className={styles.inner}>
        <div className={styles.icon}>
          <FileText size={20} />
        </div>

        <div className={styles.copy}>
          <span>{latestReport.edition} research publication</span>
          <strong>
            {latestReport.title} · {latestReport.edition}
          </strong>
          <small>
            {latestReport.pages} pages · 12 priority research ideas · Data
            through {latestReport.dataCutoff}
          </small>
        </div>

        <a href={`/reports/${latestReport.slug}`}>
          View publication <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  )
}