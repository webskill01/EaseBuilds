'use client'

import { useEffect, useRef } from 'react'

// Loads the homepage demos after the page has painted. The markup is already on
// the page from the server, so this costs nothing on first load.
export default function HomeDemos({ children }) {
  const root = useRef(null)
  useEffect(() => {
    let stop
    let gone = false
    const start = () =>
      import('./demos').then((m) => {
        if (!gone) stop = m.default(root.current)
      })
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 1500 })
      : window.setTimeout(start, 300)
    return () => {
      gone = true
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
      stop?.()
    }
  }, [])
  return (
    <div ref={root} className="hm">
      {children}
      <dialog id="dlg" aria-label="Preview">
        <button id="x" aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <div id="dbody" />
      </dialog>
    </div>
  )
}
