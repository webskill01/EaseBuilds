// Work page: a tile in the hero opens that project in the viewer.
import { calm } from '@/app/components/home/v2/motion'

export default function init(root) {
  const tabs = root.querySelectorAll('[data-panels="projects"] button')
  root.querySelectorAll('.wall a').forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault()
        tabs[a.dataset.i].click()
        root.querySelector('#work').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' })
      }),
  )
  // Fetch every site picture just before the viewer comes up, so switching never shows a blank frame.
  const io = new IntersectionObserver(
    (e) => {
      if (!e[0].isIntersecting) return
      io.disconnect()
      root.querySelectorAll('#projects img').forEach((i) => (i.loading = 'eager'))
    },
    { rootMargin: '500px' },
  )
  io.observe(root.querySelector('#projects'))
  return () => io.disconnect()
}
