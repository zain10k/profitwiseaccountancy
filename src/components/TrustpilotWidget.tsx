import { useEffect, useRef } from 'react'

const SCRIPT_SRC = 'https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js'
const BUSINESS_UNIT_ID = '6b1ee84a7fbf01aead8b1642'
export const TRUSTPILOT_URL = 'https://www.trustpilot.com/review/profitwiseaccountants.com'

declare global {
  interface Window {
    Trustpilot?: { loadFromElement: (el: HTMLElement, forceReload?: boolean) => void }
  }
}

/** Trustpilot "Review Collector" TrustBox. Loads Trustpilot's script only on pages that show it. */
export function TrustpilotWidget({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const render = () => {
      if (ref.current && window.Trustpilot) window.Trustpilot.loadFromElement(ref.current, true)
    }
    if (window.Trustpilot) {
      render()
      return
    }
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`)
    if (!script) {
      script = document.createElement('script')
      script.src = SCRIPT_SRC
      script.async = true
      document.head.appendChild(script)
    }
    script.addEventListener('load', render)
    return () => script?.removeEventListener('load', render)
  }, [])

  return (
    <div
      ref={ref}
      className={`trustpilot-widget ${className ?? ''}`}
      data-locale="en-US"
      data-template-id="56278e9abfbbba0bdcd568bc"
      data-businessunit-id={BUSINESS_UNIT_ID}
      data-style-height="52px"
      data-style-width="100%"
    >
      <a href={TRUSTPILOT_URL} target="_blank" rel="noopener">
        Trustpilot
      </a>
    </div>
  )
}
