import { useEffect } from 'react'

const SCRIPT_SRC = 'https://elfsightcdn.com/platform.js'

/**
 * Live Google reviews from our Barking Google Business listing (Elfsight widget
 * "Untitled Google Reviews", free plan: 200 views a month). The script loads only on pages that show reviews.
 */
export function ReviewsWidget() {
  useEffect(() => {
    if (!document.querySelector(`script[src="${SCRIPT_SRC}"]`)) {
      const s = document.createElement('script')
      s.src = SCRIPT_SRC
      s.async = true
      document.body.appendChild(s)
    }
  }, [])

  return <div className="elfsight-app-9236f3d5-6437-4d97-9f7f-ff9575e241ac min-h-[200px]" data-elfsight-app-lazy />
}
