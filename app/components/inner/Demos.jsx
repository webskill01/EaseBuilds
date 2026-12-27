'use client'

import { useEffect, useRef } from 'react'

const PAGES = {
  design: () => import('@/app/services/custom-website-design/design'),
  seo: () => import('@/app/services/seo-services/demo'),
  auto: () => import('@/app/services/business-automation/demo'),
  easebot: () => import('@/app/services/lead-management/demo'),
  pricing: () => import('@/app/pricing/demo'),
  about: () => import('@/app/about/demo'),
  contact: () => import('@/app/contact/demo'),
  blog: () => import('@/app/blog/demo'),
  post: () => import('@/app/blog/[slug]/demo'),
  videos: () => import('@/app/services/motion-graphics-reels-posts/demo'),
  work: () => import('@/app/portfolio/demo'),
  melbourne: () => import('@/app/portfolio/best-cleaning-and-painting-melbourne/demo'),
}

// Shared panels and steps first, then the page's own demo. Loads after the page
// has painted; all text is already in the HTML.
export default function Demos({ page, children }) {
  const root = useRef(null)
  useEffect(() => {
    const stops = []
    let gone = false
    const t = window.setTimeout(async () => {
      const [shared, own] = await Promise.all([import('./inner'), PAGES[page]()])
      if (gone) return
      stops.push(shared.default(root.current), own.default(root.current))
    }, 250)
    return () => {
      gone = true
      window.clearTimeout(t)
      stops.forEach((f) => f?.())
    }
  }, [page])
  return (
    <div ref={root} className="inner">
      {children}
    </div>
  )
}
