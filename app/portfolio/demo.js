// Work page: a tile in the hero opens that project in the viewer.
import { calm } from '@/app/components/home/v2/motion'

export default function init(root) {
  const tabs = root.querySelectorAll('[data-panels="projects"] button')
  root.querySelectorAll('.wall a').forEach(
    (a, i) =>
      (a.onclick = (e) => {
        e.preventDefault()
        tabs[i].click()
        root.querySelector('#work').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' })
      }),
  )
}
