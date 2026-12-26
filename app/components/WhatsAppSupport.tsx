'use client'

import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import styles from './whatsapp-support.module.css'

const WHATSAPP_URL =
  'https://wa.me/919209621820?text=Hello%20CredoNomics%2C%20I%20need%20help'

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      width="30"
      height="30"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.3 7.1L4.5 28l6.2-1.7c1.6.9 3.4 1.3 5.3 1.3 6.6 0 12-5.3 12-11.9C28 8.3 22.6 3 16 3Zm0 21.6c-1.7 0-3.3-.5-4.8-1.3l-.3-.2-3.6 1 1-3.5-.2-.4c-1-1.5-1.5-3.3-1.5-5.1C6.6 9.8 10.8 5.6 16 5.6s9.4 4.2 9.4 9.3-4.2 9.7-9.4 9.7Zm5.2-7.2c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z" />
    </svg>
  )
}

export default function WhatsAppSupport() {
  const [open, setOpen] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const popupRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onClick = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open ])

  if (dismissed) return null

  return (
    <div className={styles.wrap} ref={popupRef}>
      {open ? (
        <div className={styles.card} role="dialog" aria-label="Chat with CredoNomics on WhatsApp">
          <button
            type="button"
            className={styles.close}
            aria-label="Close WhatsApp support popup"
            onClick={() => setOpen(false)}
          >
            <X size={16} />
          </button>
          <p className={styles.title}>Chat with CredoNomics</p>
          <p className={styles.text}>
            Questions about our research, tools or your account? Message us on
            WhatsApp and we will get back to you.
          </p>
          <a
            className={styles.cta}
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Start a WhatsApp chat with CredoNomics support"
          >
            <WhatsAppIcon />
            Start chat
          </a>
          <button
            type="button"
            className={styles.dismiss}
            onClick={() => setDismissed(true)}
          >
            Hide this button
          </button>
        </div>
      ) : null}
      <button
        type="button"
        className={styles.button}
        aria-label="Chat with CredoNomics on WhatsApp"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <WhatsAppIcon />
      </button>
    </div>
  )
}
