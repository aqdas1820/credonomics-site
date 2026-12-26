'use client'

import { ArrowRight, Heart, HeartHandshake, Sparkles, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  mayAutoPrompt,
  safeDismissUntil,
  SUPPORT_DELAY_MS,
  SUPPORT_DISMISS_MS,
} from './support-logic'
import QRCode from 'qrcode'
import styles from './support-credonomics.module.css'

const DISMISSED_KEY = 'credonomics-support-dismissed-until'
const SESSION_KEY = 'credonomics-support-shown-in-session'

function getStoredDismissal(): number {
  try {
    return safeDismissUntil(window.localStorage.getItem(DISMISSED_KEY))
  } catch {
    return 0
  }
}

function hasSeenPrompt(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function markPromptSeen() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1')
  } catch {}
}

export default function SupportCredonomics() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const [elapsed, setElapsed] = useState(false)
  const [engaged, setEngaged] = useState(false)
  const [hintVisible, setHintVisible] = useState(false)
  const [upiAmount, setUpiAmount] = useState(100)
  const [customAmount, setCustomAmount] = useState('')
  const [qrDataUrl, setQrDataUrl] = useState('')
  const upiUri = upiAmount > 0
    ? `upi://pay?pa=credonomicsinvest@okhdfcbank&pn=CredoNomics&am=${upiAmount}&cu=INR&tn=Support%20CredoNomics`
    : ''
  useEffect(() => {
    if (!upiUri) { setQrDataUrl(''); return }
    let cancelled = false
    QRCode.toDataURL(upiUri, { width: 440, margin: 2 })
      .then(url => { if (!cancelled) setQrDataUrl(url) })
      .catch(() => { if (!cancelled) setQrDataUrl('') })
    return () => { cancelled = true }
  }, [upiUri])

  const openDialog = useCallback(() => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    dialog.showModal()
    markPromptSeen()
    setHintVisible(false)
    setOpen(true)
  }, [])

  const dismiss = useCallback(() => {
    dialogRef.current?.close()
    setOpen(false)
    setHintVisible(false)
    try {
      window.localStorage.setItem(DISMISSED_KEY, String(Date.now() + SUPPORT_DISMISS_MS))
    } catch {}
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => setElapsed(true), SUPPORT_DELAY_MS)
    const onScroll = () => {
      const scrollable = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      if (window.scrollY >= Math.max(250, scrollable * 0.2)) setEngaged(true)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!mayAutoPrompt({
      elapsed,
      engaged,
      dismissedUntil: getStoredDismissal(),
      now: Date.now(),
      shownThisSession: hasSeenPrompt(),
    })) return

    markPromptSeen()
    if (window.matchMedia('(max-width: 640px)').matches) {
      setHintVisible(true)
    } else {
      openDialog()
    }
  }, [elapsed, engaged, openDialog])

  useEffect(() => {
    if (!open) return
    const priorOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = priorOverflow
    }
  }, [open])

  return (
    <>
      {!open && !hintVisible && (
        <button
          id="support-credonomics"
          type="button"
          className={styles.launcher}
          onClick={openDialog}
          aria-haspopup="dialog"
          aria-label="Support CredoNomics"
        >
          <span className={styles.launcherHeart}><Heart size={16} fill="currentColor" aria-hidden="true" /></span>
          <span>Support CredoNomics</span>
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      )}

      {hintVisible && !open && (
        <div className={styles.mobileHint} role="group" aria-label="Optional CredoNomics support">
          <button type="button" className={styles.hintAction} onClick={openDialog}>
            <HeartHandshake size={17} aria-hidden="true" />
            <span>Support free tools from ₹10</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <button type="button" className={styles.hintClose} onClick={dismiss} aria-label="Dismiss support invitation">
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="support-title"
        aria-describedby="support-description"
        onCancel={(event) => {
          event.preventDefault()
          dismiss()
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) dismiss()
        }}
        onClose={() => setOpen(false)}
      >
        <div className={styles.card}>
          <div className={styles.ambient} aria-hidden="true" />
          <header className={styles.top}>
            <span className={styles.eyebrow}>
              <img src="/credonomics-mark.png" width="25" height="25" alt="" />
              <span><strong>CredoNomics</strong><small>Community supported research</small></span>
            </span>
            <button type="button" className={styles.close} onClick={dismiss} aria-label="Close support popup">
              <X size={19} aria-hidden="true" />
            </button>
          </header>

          <div className={styles.visualBadge} aria-hidden="true">
            <HeartHandshake size={30} strokeWidth={1.6} />
            <Sparkles size={17} className={styles.badgeSpark} />
          </div>
          <p className={styles.subheading}>BUILD SOMETHING BETTER, TOGETHER</p>
          <h2 id="support-title">A little support. <em>A lot of possibility.</em></h2>
          <p id="support-description" className={styles.intro}>
            We are building practical financial tools and source-aware research. Your optional support helps us keep improving them.
          </p>

          <div className={styles.upiBox}>
            <p className={styles.upiTitle}>Support via UPI</p>
            <p className={styles.upiText}>
              A voluntary contribution to support our research. No tax benefit,
              and no service or return is promised in exchange.
            </p>
            <div className={styles.upiAmounts} role="group" aria-label="UPI contribution amount">
              {[10, 50, 100, 500].map((value) => (
                <button
                  type="button"
                  key={value}
                  className={`${styles.upiAmount} ${value === upiAmount && !customAmount ? styles.upiSelected : ''}`}
                  aria-pressed={value === upiAmount && !customAmount}
                  onClick={() => { setUpiAmount(value); setCustomAmount('') }}
                >
                  ₹{value}
                </button>
              ))}
              <label className={styles.upiCustom}>
                <span className={styles.upiCustomLabel}>Custom amount (₹)</span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  inputMode="numeric"
                  placeholder="Other"
                  value={customAmount}
                  aria-label="Custom UPI contribution amount in rupees"
                  onChange={(event) => {
                    setCustomAmount(event.target.value)
                    const parsed = Number(event.target.value)
                    setUpiAmount(Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 0)
                  }}
                />
              </label>
            </div>
            {upiAmount > 0 && qrDataUrl ? (
              <>
                <img
                  className={styles.upiQr}
                  src={qrDataUrl}
                  width="220"
                  height="220"
                  alt={`UPI QR code to contribute ₹${upiAmount} to CredoNomics`}
                />
                <p className={styles.upiText} aria-live="polite">
                  Scan with any UPI app to contribute ₹{upiAmount} to credonomicsinvest@okhdfcbank
                </p>
                <a className={styles.upiPay} href={upiUri} aria-label={`Pay ₹${upiAmount} with a UPI app`}>
                  Pay ₹{upiAmount} with UPI app
                </a>
              </>
            ) : (
              <p className={styles.upiText} role="status">Enter an amount above ₹0 to see the QR code.</p>
            )}
          </div>

          <button type="button" className={styles.later} onClick={dismiss}>Maybe later</button>

          <p className={styles.disclaimer}>
            Not an investment · No returns, tax deduction or preferential research access promised.
          </p>
          <p className={styles.disclaimer}>
            Before making any payment, review our <a href="/terms">Terms</a>, <a href="/refund-and-cancellation-policy">Refund &amp; Cancellation Policy</a> and <a href="/shipping-and-delivery-policy">Digital Delivery Policy</a>.
          </p>
        </div>
      </dialog>
    </>
  )
}
