// Videos and posts: the player, the photo-to-poster slider and the poster maker.
import { calm, fade, ready, resize } from '@/app/components/home/v2/motion'
import { waLink } from '@/lib/wa'
import { OCCASIONS } from './data'

export default function init(root) {
  const $ = (s) => root.querySelector(s),
    $$ = (s) => [...root.querySelectorAll(s)],
    press = (all, i) => all.forEach((x, k) => x.setAttribute('aria-pressed', k == i)),
    timers = []

  // player: one video at a time, only while it is on screen
  const vids = $$('#reel video'),
    pp = $('#pp')
  let at = 0,
    held = calm() || !!navigator.connection?.saveData,
    seen = false
  vids.forEach((v) => (v.poster = v.dataset.poster))
  // start fetching a clip as soon as someone points at its button
  $$('.tvl button').forEach((b, i) => (b.onpointerenter = () => (vids[i].preload = 'auto')))
  const play = () => {
    vids.forEach((v, i) => {
      if (i == at && seen && !held) v.play().catch(() => {})
      else v.pause()
    })
    pp.setAttribute('aria-label', held ? 'Play' : 'Pause')
    pp.querySelector('path').setAttribute('d', held ? 'M8 5v14l11-7z' : 'M7 5h4v14H7zM13 5h4v14h-4z')
  }
  $('[data-panels="reel"]').addEventListener('panel', ({ detail }) => {
    at = detail
    vids[at].currentTime = 0
    held = false
    play()
  })
  pp.onclick = () => {
    held = !held
    play()
  }
  const io = new IntersectionObserver(
    (e) => {
      seen = e[0].isIntersecting
      play()
    },
    { threshold: 0.3 },
  )
  io.observe($('.tvp'))
  play()

  // photo to poster
  const cmp = $('#pcmp'),
    rg = $('#pcr')
  let touched = false
  const setX = (v) => cmp.style.setProperty('--x', v + '%')
  rg.oninput = () => {
    touched = true
    setX(rg.value)
  }
  rg.onpointerdown = () => timers.push(setTimeout(() => cmp.classList.add('drag'), 220))
  rg.onpointerup = rg.onpointercancel = () => timers.push(setTimeout(() => cmp.classList.remove('drag'), 230))
  const hint = new IntersectionObserver(
    (e) => {
      if (!e[0].isIntersecting) return
      hint.disconnect()
      cmp.classList.add('hint')
      ;[
        [82, 200],
        [18, 1400],
        [50, 2700],
      ].forEach(([v, t]) =>
        timers.push(
          setTimeout(() => {
            if (touched) return
            setX(v)
            rg.value = v
          }, t),
        ),
      )
      timers.push(setTimeout(() => cmp.classList.remove('hint'), 4000))
    },
    { threshold: 0.6 },
  )
  if (!calm()) hint.observe(cmp)
  let run = 0
  $$('#pz button').forEach(
    (b, i, all) =>
      (b.onclick = async () => {
        press(all, i)
        const r = ++run,
          n = `/images/home/post${2 - i}`
        await Promise.all([ready(n + '.avif'), ready(n + '-raw.avif')])
        if (r != run) return
        fade($('#pcmp .cmpv'), () => {
          $('#paf').src = n + '.avif'
          $('#pbe').src = n + '-raw.avif'
        })
      }),
  )

  // poster maker. Typed text only ever goes in through textContent.
  const p = $('#pst'),
    name = $('#mkn')
  let oc = 0
  const shop = () => name.value.trim() || name.placeholder
  const send = () =>
    ($('#mkw').href = waLink(
      `Hi EaseBuilds, I would like a ${OCCASIONS[oc][0]} poster${name.value.trim() ? ' for ' + name.value.trim() : ''}.`,
    ))
  name.oninput = () => {
    $('#pname').textContent = shop()
    send()
  }
  $$('#mkoc button').forEach(
    (b, i, all) =>
      (b.onclick = () => {
        press(all, i)
        oc = i
        send()
        p.style.setProperty('--ph', `url(/images/home/${OCCASIONS[i][4]}.avif)`)
        p.dataset.l = OCCASIONS[i][5]
        fade($('#pmid'), () => {
          $('#psm').textContent = OCCASIONS[i][1]
          $('#pbig').textContent = OCCASIONS[i][2]
          $('#pln').textContent = OCCASIONS[i][3]
        })
      }),
  )
  $$('#mks button').forEach(
    (b, i, all) =>
      (b.onclick = () => {
        press(all, i)
        p.dataset.k = i ? i - 1 : 3
      }),
  )
  $$('#mkz button').forEach(
    (b, i, all) =>
      (b.onclick = () => {
        press(all, i)
        resize(p, () => (p.dataset.o = i))
      }),
  )
  name.oninput()

  return () => {
    timers.forEach(clearTimeout)
    io.disconnect()
    hint.disconnect()
  }
}
