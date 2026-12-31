'use client'

import { useEffect, useRef, useState } from 'react'
import supportStyles from './support.module.css'

const ZOHO_FORM_CONTAINER_ID = 'zsWebToCase_288367000000377041'
const ZOHO_FORM_SCRIPT_SRC =
  'https://desk.zoho.in/portal/api/webform/288367000000377041?orgId=60103311967'

/**
 * Zoho Desk Advanced Web Form embed.
 *
 * Zoho refuses to render its help-center pages inside an iframe, so the
 * form is loaded with Zoho's own web-form script instead. The script
 * injects the form into the container div below.
 */
export default function ZohoDeskForm() {
  const [loaded, setLoaded] = useState(false)
  const injectedRef = useRef(false)

  useEffect(() => {
    if (injectedRef.current) return
    injectedRef.current = true

    if (document.querySelector(`script[src="${ZOHO_FORM_SCRIPT_SRC}"]`)) {
      setLoaded(true)
      return
    }

    const script = document.createElement('script')
    script.type = 'text/javascript'
    script.async = true
    script.src = ZOHO_FORM_SCRIPT_SRC
    script.onload = () => setLoaded(true)
    document.body.appendChild(script)
  }, [])

  return (
    <div className={supportStyles.formEmbed}>
      {!loaded && (
        <p className={supportStyles.formLoading} role="status">
          Loading support form…
        </p>
      )}
      <div id={ZOHO_FORM_CONTAINER_ID} />
    </div>
  )
}
