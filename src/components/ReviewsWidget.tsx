import { useEffect } from 'react'

const SCRIPT_SRC = 'https://elfsightcdn.com/platform.js'

/** Live Google reviews (Elfsight). The script loads only on pages that show reviews. */
export function ReviewsWidget() {
  useEffect(() => {
    if (!document.querySelector(`script[src="${SCRIPT_SRC}"]`)) {
      const s = document.createElement('script')
      s.src = SCRIPT_SRC
      s.async = true
      document.body.appendChild(s)
    }
  }, [])

  return <div className="elfsight-app-45df810a-1bcc-4a55-b35a-24a88fd717d7 min-h-[200px]" data-elfsight-app-lazy />
}
