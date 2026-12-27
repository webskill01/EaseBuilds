// Shared motion: switches that glide, pictures that crossfade, boxes that change
// size smoothly. Plain Web Animations, no library. Everything is skipped when the
// visitor asks for reduced motion, and every move can be interrupted.
export const EASE = 'cubic-bezier(.22,1,.36,1)'
export const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches

// One highlight per [data-glide] group slides to whichever button is on.
// It starts on the click itself, before any content work, and only animates
// transform, so it stays smooth even while a graph is being redrawn.
export function glide(root) {
  const ON = '[aria-pressed="true"],[aria-selected="true"]'
  const place = (box, still, on = box.querySelector(ON)) => {
    let pill = box._pill
    if (!pill?.isConnected) {
      pill = box._pill = document.createElement('span')
      pill.className = 'pill'
      pill.setAttribute('aria-hidden', 'true')
      box.prepend(pill)
      box.classList.add('gl')
      still = true
      size.observe(box)
    }
    if (!on?.offsetWidth) return
    const key = [on.offsetLeft, on.offsetTop, on.offsetWidth, on.offsetHeight].join()
    if (pill._k === key) return
    pill._k = key
    const a = still || calm() ? null : pill.getBoundingClientRect()
    pill.getAnimations().forEach((x) => x.cancel())
    Object.assign(pill.style, {
      left: on.offsetLeft + 'px',
      top: on.offsetTop + 'px',
      width: on.offsetWidth + 'px',
      height: on.offsetHeight + 'px',
    })
    if (!a?.width) return
    const b = pill.getBoundingClientRect()
    pill.animate(
      [
        { transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})` },
        { transform: 'none' },
      ],
      { duration: 240, easing: EASE },
    )
  }
  const size = new ResizeObserver((e) => e.forEach((x) => place(x.target, true)))
  let raf = 0
  const all = () => {
    raf = 0
    root.querySelectorAll('[data-glide]').forEach((b) => place(b))
  }
  const mo = new MutationObserver(() => (raf ||= requestAnimationFrame(all)))
  mo.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed', 'aria-selected'] })
  const press = (e) => {
    const b = e.target.closest?.('[data-glide] > :is([aria-pressed],[aria-selected])')
    if (b) place(b.parentElement, false, b)
  }
  root.addEventListener('click', press, true)
  all()
  return () => {
    root.removeEventListener('click', press, true)
    cancelAnimationFrame(raf)
    mo.disconnect()
    size.disconnect()
  }
}

// Resolves when a picture is downloaded and ready to paint.
// Kept in memory, so the second time costs nothing.
const kept = new Map()
export const ready = (src) => {
  if (!kept.has(src)) {
    const i = new Image()
    i.src = src
    kept.set(src, { i, done: i.decode().catch(() => kept.delete(src)) })
  }
  return kept.get(src).done
}

// Leaves a copy of the old picture on top and fades it away. Call just before changing src.
export function ghost(img, shift = 0) {
  if (calm() || !img.currentSrc) return
  const g = new Image()
  g.src = img.currentSrc
  g.alt = ''
  g.setAttribute('aria-hidden', 'true')
  g.className = 'ghost'
  g.style.transform = getComputedStyle(img).transform
  g.style.marginTop = -shift + 'px'
  img.parentElement.append(g)
  g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing: 'ease-out', fill: 'forwards' }).finished.finally(() =>
    g.remove(),
  )
}

// Fade out, change, fade in, and ease the height if it changed.
export async function fade(el, change) {
  if (calm()) return change()
  const id = (el._f = (el._f || 0) + 1)
  const from = el.offsetHeight
  const out = el.animate([{ opacity: getComputedStyle(el).opacity }, { opacity: 0 }], {
    duration: 80,
    easing: 'ease-in',
    fill: 'forwards',
  })
  await out.finished.catch(() => {})
  if (id !== el._f) return out.cancel()
  change()
  out.cancel()
  el.animate(
    [
      { opacity: 0, translate: '0 6px' },
      { opacity: 1, translate: '0 0' },
    ],
    { duration: 200, easing: EASE },
  )
  const to = el.offsetHeight
  if (Math.abs(to - from) > 1)
    el.animate(
      [
        { height: from + 'px', overflow: 'clip' },
        { height: to + 'px', overflow: 'clip' },
      ],
      { duration: 200, easing: EASE },
    )
}

// Change a box's shape and ease from the old size to the new one.
export function resize(el, change) {
  if (calm()) return change()
  const a = el.getBoundingClientRect()
  el.getAnimations().forEach((x) => x.effect.getKeyframes()[0].width && x.cancel())
  change()
  const b = el.getBoundingClientRect()
  el.animate(
    [
      { width: a.width + 'px', height: a.height + 'px' },
      { width: b.width + 'px', height: b.height + 'px' },
    ],
    { duration: 340, easing: EASE },
  )
}

// Rearrange several elements and let each travel from its old place to its new one.
export function travel(els, change) {
  if (calm()) return change()
  const a = els.map((e) => e.getBoundingClientRect())
  change()
  els.forEach((e, i) => {
    const b = e.getBoundingClientRect()
    if (!b.width || !a[i].width) return
    e.animate(
      [
        {
          transformOrigin: '0 0',
          transform: `translate(${a[i].left - b.left}px,${a[i].top - b.top}px) scale(${a[i].width / b.width},${a[i].height / b.height})`,
        },
        { transformOrigin: '0 0', transform: 'none' },
      ],
      { duration: 340, easing: EASE },
    )
  })
}
