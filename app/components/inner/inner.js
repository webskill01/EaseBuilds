// Behaviour shared by every inner page: reason lists, stacked panels and steps.
import { calm, ghost, ready, resize } from '@/app/components/home/v2/motion'

// Panels lie on top of each other, so a section never changes height.
export const show = (box, i) =>
  box.querySelectorAll(':scope > .pn').forEach((p, k) => {
    p.classList.toggle('on', k == i)
    p.inert = k != i
  })

export default function init(root) {
  const $$ = (s, r = root) => [...r.querySelectorAll(s)]

  // [data-panels="id"]: a row of buttons that switches the stack with that id
  $$('[data-panels]').forEach((bar) => {
    const box = root.querySelector('#' + bar.dataset.panels),
      bs = $$('button', bar),
      tab = bar.getAttribute('role') == 'tablist',
      go = (i) => {
        bs.forEach((b, k) => {
          b.setAttribute(tab ? 'aria-selected' : 'aria-pressed', k == i)
          if (tab) b.tabIndex = k == i ? 0 : -1
        })
        show(box, i)
        bar.dispatchEvent(new CustomEvent('panel', { detail: i }))
      }
    bs.forEach((b, i) => {
      b.onclick = () => go(i)
      b.onkeydown = (e) => {
        const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
        if (!k) return
        e.preventDefault()
        const n = (i + k + bs.length) % bs.length
        go(n)
        bs[n].focus()
      }
    })
  })

  // website frame: computer or phone
  $$('.sitev').forEach((v) => {
    const im = v.querySelector('img'),
      fr = v.querySelector('.frame'),
      box = v.querySelector('.scroll')
    let run = 0
    $$('.seg button', v).forEach(
      (b, i, all) =>
        (b.onclick = async () => {
          const r = ++run,
            src = `/images/home/${v.dataset.img}-${i ? 'm' : 'd'}.avif`
          all.forEach((x) => x.setAttribute('aria-pressed', x == b))
          await ready(src)
          if (r != run || im.src.endsWith(src)) return
          ghost(im, box.scrollTop)
          resize(fr, () => {
            fr.classList.toggle('m', !!i)
            im.removeAttribute('srcset')
            im.src = src
            im.width = i ? 480 : 1000
            im.height = i ? 2830 : 2188
          })
          box.scrollTop = 0
        }),
    )
  })

  // reason list with a picture, or a stack of drawings, beside it
  $$('.whyg').forEach((g) => {
    let run = 0
    const im = g.querySelector('.shotv > img'),
      st = g.querySelector('.shotv > .stack')
    $$('.wi', g).forEach((w, i, all) => {
      w.querySelector('button').onclick = async () => {
        const r = ++run
        all.forEach((x) => {
          x.classList.toggle('on', x == w)
          x.querySelector('button').setAttribute('aria-expanded', x == w)
        })
        if (st) return show(st, i)
        const src = w.dataset.src
        if (!im || im.src.endsWith(src)) return
        await ready(src)
        if (r != run) return
        const put = () => {
          im.src = src
          im.alt = w.dataset.alt || ''
          im.parentElement.classList.toggle('ico', !w.dataset.alt)
        }
        const photo = !!w.dataset.alt
        if (calm()) return put()
        if (photo && !im.parentElement.classList.contains('ico')) {
          ghost(im)
          return put()
        }
        // Anything with an icon in it takes turns: one leaves, then the next arrives.
        // Two at once overlap, or stretch the icon to the size of the photo.
        const gone = im.parentElement.classList.contains('ico') ? { opacity: 0, scale: 0.86 } : { opacity: 0 }
        const out = im.animate([{}, gone], { duration: 130, easing: 'ease-in', fill: 'forwards' })
        await out.finished.catch(() => {})
        if (r != run) return out.cancel()
        put()
        await im.decode().catch(() => {})
        out.cancel()
        if (r == run)
          im.animate([photo ? { opacity: 0 } : { opacity: 0, scale: 0.86 }, {}], { duration: 300, easing: 'ease-out' })
      }
    })
  })
}
