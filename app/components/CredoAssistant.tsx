'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import styles from './credo-assistant.module.css'

type Link = { label: string; href: string }
type Msg = { from: 'bot' | 'user'; text: string; links?: Link[] }

const WHATSAPP = 'https://wa.me/919209621820?text=Hello%20CredoNomics%2C%20I%20need%20help'

const CHIPS = [
  'What is SIP?',
  'How to apply for IPO?',
  'Latest card changes',
  'Raise a support request',
  'Contact us',
]

function answer(raw: string): Msg {
  const q = raw.toLowerCase()
  const has = (...words: string[]) => words.some((w) => q.includes(w))

  if (has('hello', 'hi', 'hey', 'namaste'))
    return { from: 'bot', text: 'Hello! I am Credo Assistant. Ask me about SIP, mutual funds, IPOs, credit cards, or how to reach our support team.' }
  if (has('thank'))
    return { from: 'bot', text: 'You are welcome. Learn, invest, grow — and feel free to ask anything else.' }
  if (has('sip'))
    return {
      from: 'bot',
      text: 'A SIP (Systematic Investment Plan) lets you invest a fixed amount in a mutual fund every month. Small, regular investments over a long period benefit from compounding and rupee-cost averaging. It does not guarantee returns.',
      links: [{ label: 'Explore mutual funds', href: '/mutual-funds' }, { label: 'MF tools', href: '/tools' }],
    }
  if (has('mutual fund', 'mf ', 'fund'))
    return {
      from: 'bot',
      text: 'Mutual funds pool money from many investors and invest it across stocks, bonds or other assets, managed by professionals. Returns are market-linked and not guaranteed. Read scheme documents carefully before investing.',
      links: [{ label: 'Mutual funds section', href: '/mutual-funds' }, { label: 'Research guides', href: '/research' }],
    }
  if (has('ipo'))
    return {
      from: 'bot',
      text: 'To apply for an IPO you need a demat account with a broker or your bank (ASBA). Check the open IPOs, read the prospectus, apply within the issue dates, and wait for allotment. Listing gains are never guaranteed.',
      links: [{ label: 'IPO dashboard', href: '/ipo' }, { label: 'Upcoming IPOs', href: '/ipo/upcoming' }],
    }
  if (has('card', 'credit'))
    return {
      from: 'bot',
      text: 'We track credit-card fee changes, reward devaluations and new offers from Indian banks, verified against official notices.',
      links: [{ label: 'Credit cards', href: '/cards' }, { label: 'Latest card changes', href: '/research/watch' }],
    }
  if (has('rbi'))
    return {
      from: 'bot',
      text: 'Our RBI guides explain banking rules in simple language — digital lending, ombudsman complaints, payment safety and more, based on official RBI directions.',
      links: [{ label: 'Research Watch guides', href: '/research/watch' }],
    }
  if (has('sebi'))
    return {
      from: 'bot',
      text: 'We cover SEBI updates that affect investors — mutual fund rules, IPO norms and investor-protection measures, verified from official sources.',
      links: [{ label: 'Research Watch guides', href: '/research/watch' }, { label: 'Research', href: '/research' }],
    }
  if (has('support', 'case', 'complaint', 'help', 'request', 'ticket'))
    return {
      from: 'bot',
      text: 'You can raise a support request on our website and get a case ID instantly. We respond within 2 working days.',
      links: [{ label: 'Raise a support request', href: '/support' }, { label: 'WhatsApp us', href: WHATSAPP }],
    }
  if (has('contact', 'whatsapp', 'email', 'phone', 'call', 'mail'))
    return {
      from: 'bot',
      text: 'Email: support@credonomics.in • Phone: 02562455327 • WhatsApp: 9209621820. We usually respond within 2 working days.',
      links: [{ label: 'Contact page', href: '/contact' }, { label: 'WhatsApp us', href: WHATSAPP }],
    }
  if (has('about', 'credonomics', 'who are'))
    return {
      from: 'bot',
      text: 'CredoNomics Investment Solutions is an India-first financial research platform. We publish verified guides on mutual funds, IPOs, credit cards and RBI/SEBI rules — Learn, Invest, Grow.',
      links: [{ label: 'About CredoNomics', href: '/about' }],
    }
  if (has('fee', 'charge', 'cost', 'price'))
    return {
      from: 'bot',
      text: 'CredoNomics research and guides are free to read. For bank or card charges, check our latest verified updates before you pay anything.',
      links: [{ label: 'Latest updates', href: '/research/watch' }, { label: 'Credit cards', href: '/cards' }],
    }
  if (has('invest', 'buy', 'sell', 'recommend', 'should i'))
    return {
      from: 'bot',
      text: 'I cannot give personal investment advice or buy/sell recommendations. Our guides explain how products work so you can decide, ideally with a SEBI-registered adviser for personal advice.',
      links: [{ label: 'Research guides', href: '/research' }],
    }
  return {
    from: 'bot',
    text: 'I could not find that in our guides yet. You can raise a support request and get a case ID, or message us on WhatsApp — a human will help.',
    links: [
      { label: 'Raise a support request', href: '/support' },
      { label: 'WhatsApp 9209621820', href: WHATSAPP },
      { label: 'Email support@credonomics.in', href: 'mailto:support@credonomics.in' },
    ],
  }
}

export default function CredoAssistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'bot', text: 'Hello, I am Credo Assistant. Ask me about SIP, IPOs, credit cards, or support.' },
  ])
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const ask = (text: string) => {
    const t = text.trim()
    if (!t) return
    setMsgs((m) => [...m, { from: 'user', text: t }, answer(t)])
    setInput('')
  }

  return (
    <div className={styles.wrap}>
      {open ? (
        <div className={styles.panel} role="dialog" aria-label="Credo Assistant chat">
          <div className={styles.header}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.png" alt="" width={36} height={36} className={styles.avatar} />
            <div className={styles.headText}>
              <b>Credo Assistant</b>
              <span>CredoNomics • replies instantly</span>
            </div>
            <button type="button" className={styles.close} aria-label="Close chat" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </div>
          <div className={styles.messages} ref={listRef} aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === 'bot' ? styles.bot : styles.user}>
                <p>{m.text}</p>
                {m.links ? (
                  <div className={styles.links}>
                    {m.links.map((l) => (
                      <a key={l.href + l.label} href={l.href} {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                        {l.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <div className={styles.chips}>
            {CHIPS.map((c) => (
              <button key={c} type="button" onClick={() => ask(c)}>{c}</button>
            ))}
          </div>
          <form
            className={styles.form}
            onSubmit={(e) => { e.preventDefault(); ask(input) }}
          >
            <label className={styles.srOnly} htmlFor="credo-assistant-input">Type your question</label>
            <input
              id="credo-assistant-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about SIP, IPO, cards…"
              autoComplete="off"
            />
            <button type="submit" aria-label="Send message"><Send size={17} /></button>
          </form>
          <p className={styles.disclaimer}>Educational content only. Not investment advice.</p>
        </div>
      ) : null}
      <button
        type="button"
        className={styles.fab}
        aria-label={open ? 'Close Credo Assistant chat' : 'Open Credo Assistant chat'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={26} /> : <MessageCircle size={27} />}
      </button>
    </div>
  )
}
