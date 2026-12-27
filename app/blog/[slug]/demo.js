// Article: copy buttons, copy link, and which part you are reading.
import copy from '../copy'

export default function init(root) {
  copy(root)
  // fill in once: textContent only, so typed text can never become markup
  root.querySelectorAll('.fillb input').forEach((f) => {
    const spots = [...root.querySelectorAll(`.tpx [data-k="${f.dataset.f}"]`)].map((x) => [x, x.textContent])
    f.oninput = () =>
      spots.forEach(([x, blank]) => {
        x.textContent = f.value.trim() || blank
        x.classList.toggle('done', !!f.value.trim())
      })
  })
  const links = [...root.querySelectorAll('.toc a')]
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return
        links.forEach((a) =>
          a.hash == '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'),
        )
      }),
    { rootMargin: '-25% 0px -65% 0px' },
  )
  root.querySelectorAll('.bc section[id]').forEach((s) => io.observe(s))
  const menu = root.querySelector('.tocm')
  // close the list first, then jump: closing it afterwards would move the target
  menu.onclick = (e) => {
    const a = e.target.closest('a')
    if (!a) return
    e.preventDefault()
    menu.open = false
    history.replaceState(history.state, '', a.hash)
    root.querySelector(a.hash).scrollIntoView()
  }
  root.querySelectorAll('.cl').forEach(
    (b) =>
      (b.onclick = async () => {
        const ok = await navigator.clipboard.writeText(b.dataset.u).then(
          () => 1,
          () => 0,
        )
        b.textContent = ok ? 'Link copied' : 'Could not copy'
        setTimeout(() => (b.textContent = 'Copy link'), 1800)
      }),
  )
  return () => io.disconnect()
}
