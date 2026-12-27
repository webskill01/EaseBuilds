'use client'

import { useEffect, useRef } from 'react'

// Wires up the page's interactive parts once the browser is idle.
export default function DesignDemos({ children }) {
  const root = useRef(null)
  useEffect(() => {
    let stop
    let gone = false
    const start = () =>
      import('./design').then((m) => {
        if (!gone) stop = m.default(root.current)
      })
    const t = window.setTimeout(start, 250)
    return () => {
      gone = true
      window.clearTimeout(t)
      stop?.()
    }
  }, [])
  return <div ref={root}>{children}</div>
}
