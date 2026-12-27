// Interactive parts of the Website design page. Shared parts (project viewer,
// questions, message builder) come from the homepage's demos.
import { waLink as wa } from '@/lib/wa'
import { calm as isCalm, EASE, fade, ghost, ready, resize, travel } from '@/app/components/home/v2/motion'

export default function init(root) {
  const $ = (s) => root.querySelector(s),
    $$ = (s, r = root) => [...r.querySelectorAll(s)],
    calm = isCalm(),
    press = (bs, b) => bs.forEach((x) => x.setAttribute('aria-pressed', x == b)),
    seg = (id, f) =>
      $$(`#${id} button`).forEach(
        (b, i, all) =>
          (b.onclick = () => {
            press(all, b)
            f(i)
          }),
      ),
    // panels lie on top of each other, so the section never changes height
    show = (box, i) =>
      $$(':scope > .pn', box).forEach((p, k) => {
        p.classList.toggle('on', k == i)
        p.inert = k != i
      }),
    timers = [],
    later = (f, t) => timers.push(setTimeout(f, t))

  // plan and finished site
  const cmp = $('#cmp'),
    rg = $('#cmpr')
  let touched = false
  const setX = (v) => cmp.style.setProperty('--x', v + '%')
  rg.oninput = () => {
    touched = true
    setX(rg.value)
  }
  rg.onpointerdown = () => later(() => cmp.classList.add('drag'), 220)
  rg.onpointerup = rg.onpointercancel = () => later(() => cmp.classList.remove('drag'), 230)
  if (!calm) {
    cmp.classList.add('hint')
    ;[
      [78, 500],
      [24, 1700],
      [50, 3000],
    ].forEach(([v, t]) =>
      later(() => {
        if (touched) return
        setX(v)
        rg.value = v
      }, t),
    )
    later(() => cmp.classList.remove('hint'), 4300)
  }

  // reasons
  let wr = 0
  $$('.wi').forEach((w, _, all) => {
    w.querySelector('button').onclick = async () => {
      const r = ++wr,
        im = $('#wimg')
      all.forEach((x) => {
        x.classList.toggle('on', x == w)
        x.querySelector('button').setAttribute('aria-expanded', x == w)
      })
      if (im.src.endsWith(w.dataset.src)) return
      await ready(w.dataset.src)
      if (r != wr) return
      ghost(im)
      im.src = w.dataset.src
      im.alt = w.dataset.alt
    }
  })

  // sample site
  const lab = $('#lab'),
    fr = $('.lfr'),
    parts = $$('.lt strong,.lt span,.lt u,.lph,.lcards i,.lnav b,.lnav u')
  const screen = (s) => {
      if (lab.dataset.s != s) resize(fr, () => (lab.dataset.s = s))
    },
    google = (on) => lab.classList.toggle('g', on),
    play = () => {
      if (calm) return
      $$('.lnav,.lt strong,.lt span,.lt u,.lph,.lcards i').forEach((e, k) =>
        e.animate(
          [
            { opacity: 0, translate: '0 22px' },
            { opacity: 1, translate: '0 0' },
          ],
          { duration: 620, delay: k * 85, easing: EASE, fill: 'backwards' },
        ),
      )
    }
  seg('ls', (i) => screen(i ? 'd' : 'm'))
  seg('lc', (i) => (lab.dataset.c = i))
  seg('lf', (i) => travel($$('.lt strong,.lnav b'), () => (lab.dataset.f = i)))
  seg('ll', (i) => travel(parts, () => (lab.dataset.l = i)))
  seg('lg', (i) => google(!i))
  $('#lm').onclick = play
  // opening a feature shows what it does straight away
  $$('#ichips button').forEach(
    (b, i, all) =>
      (b.onclick = () => {
        press(all, b)
        show($('#istack'), i)
        google(i == 5 && $('#lg [aria-pressed=true]').dataset.i == 0)
        screen(i == 0 && $('#ls [aria-pressed=true]').dataset.i == 0 ? 'm' : 'd')
        if (i == 4) later(play, 200)
      }),
  )
  screen('m')

  // steps
  const tr = $$('#track button')
  const step = (i) => {
    tr.forEach((b, k) => {
      b.setAttribute('aria-selected', k == i)
      b.tabIndex = k == i ? 0 : -1
    })
    show($('#pstack'), i)
  }
  tr.forEach((b, i) => {
    b.onclick = () => step(i)
    b.onkeydown = (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
      if (!k) return
      e.preventDefault()
      const n = (i + k + tr.length) % tr.length
      step(n)
      tr[n].focus()
    }
  })
  step(0)

  // cost: only figures already published on the site, everything else is a quote
  const pg = $('#epages')
  let sys = 0,
    con = 0
  const say = (id, t) => {
    const e = $(id)
    if (e.dataset.t == t) return
    e.dataset.t = t
    fade(e, () => (e.textContent = t))
  }
  const cost = () => {
    const n = +pg.value,
      flat = n == 1 && !sys
    pg.style.setProperty('--v', ((n - 1) / 19) * 100 + '%')
    $('#eout').textContent = n == 1 ? '1 page' : n + ' pages'
    say('#eprice', flat ? '₹2,999' : 'Custom quote')
    say('#etime', n < 6 ? 'About a week' : n < 11 ? 'About two weeks' : 'About three weeks')
    say(
      '#enote',
      con
        ? 'Photos and text are what move the date most, so we agree it with you first.'
        : flat
          ? 'A landing page, with first-year domain and hosting included.'
          : 'One fixed figure for your list, agreed before any work starts.',
    )
    $('#esend').href = wa(
      `Hi EaseBuilds, I want a price for custom website design.\n- ${n == 1 ? 'Landing page' : n + ' pages'}\n- Connects to a system I use: ${sys ? 'yes' : 'no'}\n- Photos and text: ${['ready', 'some ready', 'not yet'][con]}`,
    )
  }
  ;['#eprice', '#etime', '#enote'].forEach((x) => ($(x).dataset.t = $(x).textContent))
  pg.oninput = cost
  seg('esys', (i) => {
    sys = i
    cost()
  })
  seg('econ', (i) => {
    con = i
    cost()
  })
  cost()
  return () => timers.forEach(clearTimeout)
}
