'use client'

import { CalendarPlus, Download, MapPin, Sparkles, Users } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import styles from './family-event-poster.module.css'

const POSTER_SRC = '/event/poster.jpg'
// 1 January 2027, start of day in Asia/Kolkata (IST, UTC+05:30).
const EVENT_START_MS = Date.parse('2027-01-01T00:00:00+05:30')

const TOPICS = [
  { label: 'Financial planning', detail: 'Setting family goals, budgeting and building an emergency cushion before investing.' },
  { label: 'Mutual fund basics', detail: 'What mutual funds are, how NAV works, and how to read a factsheet and riskometer.' },
  { label: 'SIP & lump sum', detail: 'Regular monthly investing versus one-time investing, and when each approach fits.' },
  { label: 'Compounding', detail: 'How returns on returns grow over long periods, and why starting early matters.' },
  { label: 'Risk management', detail: 'Understanding market risk, diversification and matching investments to time horizon.' },
  { label: 'Long-term wealth creation', detail: 'Discipline, patience and periodic review for goals that are years away.' },
] as const

function pad(value: number) {
  return String(value).padStart(2, '0')
}

function useCountdown(targetMs: number) {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  if (now === null) return null
  const diff = Math.max(0, targetMs - now)
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1_000) % 60,
    live: diff === 0,
  }
}

function downloadCalendarFile() {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CredoNomics//Family Financial Literacy Initiative//EN',
    'BEGIN:VEVENT',
    'UID:family-financial-literacy-20270101@credonomics.in',
    'DTSTAMP:20261224T000000Z',
    'DTSTART;VALUE=DATE:20270101',
    'DTEND;VALUE=DATE:20270102',
    'SUMMARY:Family Financial Literacy Gathering — CredoNomics',
    'LOCATION:Dhule\\, Maharashtra',
    'DESCRIPTION:Family Financial Literacy Initiative — a private\\, non-commercial family financial literacy gathering organised by Aqdas Shaikh\\, Founder\\, CredoNomics Investment Solutions. Topics: financial planning\\, mutual fund basics\\, SIP & lump sum\\, compounding\\, risk management and long-term wealth creation. Educational content only. Not investment advice.',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'family-financial-literacy-1-jan-2027.ics'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export default function FamilyEventPoster() {
  const countdown = useCountdown(EVENT_START_MS)
  const [activeTopic, setActiveTopic] = useState(0)
  const posterRef = useRef<HTMLDivElement>(null)

  const units = useMemo(
    () =>
      countdown
        ? [
            { value: String(countdown.days), label: 'Days' },
            { value: pad(countdown.hours), label: 'Hours' },
            { value: pad(countdown.minutes), label: 'Minutes' },
            { value: pad(countdown.seconds), label: 'Seconds' },
          ]
        : [
            { value: '––', label: 'Days' },
            { value: '––', label: 'Hours' },
            { value: '––', label: 'Minutes' },
            { value: '––', label: 'Seconds' },
          ],
    [countdown],
  )

  function handleTilt(event: React.MouseEvent<HTMLDivElement>) {
    const el = posterRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(1100px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`
  }

  function resetTilt() {
    if (posterRef.current) posterRef.current.style.transform = ''
  }

  return (
    <section className={styles.section} data-cm-reveal aria-labelledby="family-event-heading">
      <div className={styles.shell}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>
            <i aria-hidden /> <Sparkles size={15} aria-hidden /> FAMILY FINANCIAL LITERACY INITIATIVE
          </span>
          <h2 id="family-event-heading">New Year, <span>New Money Habits</span></h2>
          <p className={styles.lede}>
            A family financial literacy gathering to begin 2027 with clearer money
            decisions — saving discipline, mutual fund basics and long-term thinking,
            explained in simple language.
          </p>
          <div className={styles.meta}>
            <span><MapPin size={16} aria-hidden /> 1 January 2027 · Dhule, Maharashtra</span>
            <span><Users size={16} aria-hidden /> 25–30 family members</span>
          </div>

          <div className={styles.countdown} role="timer" aria-label="Countdown to 1 January 2027">
            {units.map((unit) => (
              <div className={unit.label === 'Seconds' ? `${styles.unit} ${styles.tick}` : styles.unit} key={unit.label}>
                <strong key={unit.value}>{unit.value}</strong>
                <span>{unit.label}</span>
              </div>
            ))}
          </div>
          <p className={styles.countdownNote}>
            {countdown?.live ? 'The gathering day is here.' : 'Counting down to the gathering day (IST).'}
          </p>

          <div className={styles.chips} role="tablist" aria-label="Session topics">
            {TOPICS.map((topic, index) => (
              <button
                key={topic.label}
                type="button"
                role="tab"
                aria-selected={activeTopic === index}
                className={activeTopic === index ? styles.chipActive : styles.chip}
                onClick={() => setActiveTopic(index)}
                onMouseEnter={() => setActiveTopic(index)}
              >
                {topic.label}
              </button>
            ))}
          </div>
          <p className={styles.topicDetail} aria-live="polite">
            <strong>{TOPICS[activeTopic].label}:</strong> {TOPICS[activeTopic].detail}
          </p>

          <div className={styles.actions}>
            <button type="button" className={styles.primaryButton} onClick={downloadCalendarFile}>
              <CalendarPlus size={18} aria-hidden /> Add to Calendar
            </button>
            <a className={styles.secondaryButton} href={POSTER_SRC} download>
              <Download size={18} aria-hidden /> Download Poster
            </a>
          </div>

          <p className={styles.note}>
            A private, non-commercial family initiative by Aqdas Shaikh, Founder,
            CredoNomics Investment Solutions. Educational content only. Not investment advice.
          </p>
          <p className={styles.footerLine}>
            credonomics.in&nbsp;|&nbsp;support@credonomics.in&nbsp;|&nbsp;02562455327
          </p>
          <div className={styles.stats} aria-hidden>
            <div className={styles.stat}><b>25–30</b><span>Family members</span></div>
            <div className={styles.stat}><b>6</b><span>Session topics</span></div>
            <div className={styles.stat}><b>1 Jan</b><span>New Year gathering</span></div>
          </div>
        </div>

        <div
          className={styles.posterWrap}
          ref={posterRef}
          onMouseMove={handleTilt}
          onMouseLeave={resetTilt}
        >
          <div className={styles.posterInner}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={POSTER_SRC}
            alt="Poster: New Year, New Money Habits — Family Financial Literacy Gathering, 1 January 2027, Dhule, Maharashtra"
            width={1600}
            height={900}
            loading="lazy"
          />
          <span className={styles.posterBadge}>1 Jan 2027 · Dhule</span>
          </div>
        </div>

        <div className={styles.marquee} aria-hidden>
          <div className={styles.marqueeTrack}>
            {[0, 1].map((copy) => (
              <span key={copy}>
                {TOPICS.map((topic) => `${topic.label}  ✦  `).join('')}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
