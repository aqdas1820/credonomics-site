import styles from './research-watch.module.css'

/** Card-sized view of a WatchItem: only the fields the list card renders. */
export type ResearchWatchCardData = {
  slug: string
  title: string
  summary: string
  category: string
  checkedAt: string
  eventDate: string
  dateLabel: string
  status: string
}

export default function ResearchWatchCard({ item }: { item: ResearchWatchCardData }) {
  return <a className={styles.card} href={`/research/watch/${item.slug}`}>
    <small>{item.category} · {item.status} · Checked {item.checkedAt}</small><h3>{item.title}</h3><p>{item.summary}</p><b>{item.dateLabel}: {item.eventDate}</b><span>Read the action guide →</span>
  </a>
}
