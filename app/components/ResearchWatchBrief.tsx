import { researchWatch, WATCH_CHECKED_AT, watchStatus, type WatchItem } from '../data/research-watch'
import ResearchWatchCard, { type ResearchWatchCardData } from './ResearchWatchCard'
import ResearchWatchShowMoreGrid from './ResearchWatchShowMoreGrid'
import styles from './research-watch.module.css'

function toCardData(item: WatchItem): ResearchWatchCardData {
  return {
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    category: item.category,
    checkedAt: item.checkedAt,
    eventDate: item.eventDate,
    dateLabel: item.dateLabel,
    status: watchStatus(item),
  }
}

/**
 * Research Watch card list.
 *
 * - `limit`: show only the latest N guides (by publication/check date) with a
 *   count and a link to the full list. Used on the homepage and /research.
 * - `showMoreStep`: show the full list latest-first, revealing that many
 *   cards at a time behind a "Show more" button. Used on /research/watch.
 * - Neither: every matching guide, in data order, as before (category,
 *   card-specific and monthly-bulletin lists).
 */
export default function ResearchWatchBrief({ cardId, category, month, limit, showMoreStep }: { cardId?: string; month?: string; category?: WatchItem['category'] | WatchItem['category'][]; limit?: number; showMoreStep?: number }) {
  const selected = cardId ? researchWatch.filter(item => item.cardIds?.includes(cardId)) : researchWatch.filter(item => !category || (Array.isArray(category) ? category.includes(item.category) : item.category === category))
  const matched = selected.filter(item => !month || (item.publishedAt ?? item.checkedAt).startsWith(month) || item.checkedAt.startsWith(month))
  const capped = limit !== undefined || showMoreStep !== undefined
  // The data file is append-ordered, so capped views sort a copy latest-first
  // (stable sort keeps editorial order within the same date).
  const items = capped
    ? [...matched].sort((a, b) => (b.publishedAt ?? b.checkedAt).localeCompare(a.publishedAt ?? a.checkedAt))
    : matched
  const latestCheck = month ? items.reduce((latest, item) => item.checkedAt > latest ? item.checkedAt : latest, '') : WATCH_CHECKED_AT
  if (!items.length) return null
  const visible = limit !== undefined ? items.slice(0, limit) : items
  return <section className={styles.brief} aria-labelledby={cardId ? 'card-watch-title' : 'research-watch-title'}>
    <div className={styles.heading}><div><span>RESEARCH WATCH · LATEST CHECK {latestCheck}</span><h2 id={cardId ? 'card-watch-title' : 'research-watch-title'}>{cardId ? 'Research updates for this card' : 'Changes worth acting on.'}</h2></div><a href="/research/watch">Open Research Watch →</a></div>
    <p>Source-checked updates with clear dates and practical next steps. Status is a snapshot at the check date; upcoming notices are not applied to current card rankings.</p>
    {showMoreStep !== undefined
      ? <ResearchWatchShowMoreGrid items={items.map(toCardData)} initialCount={showMoreStep} step={showMoreStep} />
      : <>
        <div className={styles.grid}>{visible.map(item => <ResearchWatchCard item={toCardData(item)} key={item.slug} />)}</div>
        {limit !== undefined && items.length > visible.length && <div className={styles.listFooter}>
          <p>Showing the latest {visible.length} of {items.length} Research Watch guides.</p>
          <a className={styles.showMoreButton} href="/research/watch">View all {items.length} guides →</a>
        </div>}
      </>}
  </section>
}
