'use client'

import { useState } from 'react'
import ResearchWatchCard, { type ResearchWatchCardData } from './ResearchWatchCard'
import styles from './research-watch.module.css'

/**
 * Full Research Watch list with a show-more pattern: renders `initialCount`
 * cards first, then reveals `step` more per click until every guide is shown.
 * The initial slice is server-rendered; expanding needs JavaScript.
 */
export default function ResearchWatchShowMoreGrid({ items, initialCount, step }: { items: ResearchWatchCardData[]; initialCount: number; step: number }) {
  const [visibleCount, setVisibleCount] = useState(initialCount)
  const visible = items.slice(0, visibleCount)
  const remaining = items.length - visible.length
  return <>
    <div className={styles.grid}>{visible.map(item => <ResearchWatchCard item={item} key={item.slug} />)}</div>
    <div className={styles.listFooter}>
      <p aria-live="polite">Showing {visible.length} of {items.length} Research Watch guides, latest first.</p>
      {remaining > 0 && <button className={styles.showMoreButton} type="button" onClick={() => setVisibleCount(count => count + step)}>Show {Math.min(step, remaining)} more guides</button>}
    </div>
  </>
}
