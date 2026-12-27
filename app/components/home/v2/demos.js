// Homepage demos: project showcase, map search, dashboards, chat bot, price list.
// ponytail: plain DOM on server-rendered markup. No library, about 9 KB gzipped,
// loaded after first paint. Every number and business in here is an example.
import { waLink as wa } from '@/lib/wa'
import { calm as isCalm, fade, ghost, glide, ready, resize } from './motion'

export default function init(root) {
  // Runs once the page is idle: fetch the small 3D icons (about 50 KB in all) so none appears late on scroll.
  root.querySelectorAll('img[src*="/ic-"],img[src*="/step-"]').forEach((i) => (i.loading = 'eager'))
  const ctl = new AbortController(),
    signal = ctl.signal,
    obs = []
  const watch = (f, o) => {
    const x = new IntersectionObserver(f, o)
    obs.push(x)
    return x
  }
  const $ = (s) => root.querySelector(s),
    $$ = (s, r = root) => [...r.querySelectorAll(s)],
    calm = isCalm(),
    wait = (t) => new Promise((r) => setTimeout(r, calm ? 0 : t)),
    inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
  const stopGlide = glide(root)
  const seen = (el, f, m = '200px') =>
    watch(
      (e, o) => {
        if (e[0].isIntersecting) {
          o.disconnect()
          f()
        }
      },
      { rootMargin: m },
    ).observe(el)
  const tabs = (box, n) =>
    box.addEventListener('keydown', (e) => {
      const b = $$('button', box),
        i = b.indexOf(document.activeElement),
        k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
      if (k && i > -1) {
        e.preventDefault()
        const t = b[(i + k + b.length) % b.length]
        t.focus()
        t.click()
      }
    })
  const pick = (box, i) =>
    $$('button', box).forEach((b, k) => {
      b.setAttribute('aria-selected', k == i)
      b.tabIndex = k == i ? 0 : -1
    })
  // projects
  const P = [
    [
      'best',
      'Best Cleaning & Painting',
      'bestcleaningandpainting.services',
      'Service website for a Melbourne company. Quote requests go straight to WhatsApp.',
    ],
    [
      'c3',
      'C3 Career Consultants',
      'c3consultants.in',
      'Consultancy website with a consultation booking button on every screen.',
    ],
    ['modgill', 'Modgill Travels', 'modgilltravels.in', 'Taxi booking website in Patiala, with a page for each route.'],
    ['tape', 'Tape India', 'tapeindia.shop', 'Product website for an industrial tape manufacturer.'],
  ]
  let pi = 0,
    pv = 'd',
    pr = 0
  const showP = async (i, v = pv) => {
    const r = ++pr,
      p = P[i],
      src = `/images/home/${p[0]}-${v}.avif`,
      m = $('#pimg'),
      box = $('#pscroll')
    pick($('#ptabs'), i)
    $$('.viewer .seg button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.v == v))
    if (i != pi || !$('#pinfo').firstChild)
      fade($('#pinfo'), () => {
        $('#pinfo').innerHTML = `<p>${p[3]}</p><a href="https://${p[2]}" target="_blank" rel="noopener">Open the live site</a>`
      })
    pi = i
    ready(`/images/home/${p[0]}-m.avif`)
    await ready(src)
    if (r != pr) return
    if (!m.src.endsWith(src)) ghost(m, box.scrollTop)
    const set = () => {
      $('#frame').classList.toggle('m', v == 'm')
      m.src = src
      m.width = v == 'd' ? 1000 : 480
      m.height = v == 'd' ? 2188 : 2830
    }
    if (v != pv) resize($('#frame'), set)
    else set()
    pv = v
    m.alt = p[1] + ' website'
    $('#purl').textContent = p[2]
    box.scrollTop = 0
  }
  if ($('#ptabs')) {
    $$('#ptabs button').forEach((b, i) => (b.onclick = () => showP(i)))
    tabs($('#ptabs'))
    seen(
      $('#ptabs'),
      () => {
        showP(0)
        P.forEach((p) => ready(`/images/home/${p[0]}-d.avif`))
      },
      '600px',
    )
    $$('.viewer .seg button').forEach((b) => (b.onclick = () => showP(pi, b.dataset.v)))
  }

  // google
  const G = [
    ['Dentist', 'dentist near me', 'Smile Dental', 'dent', 'Dental clinic', 'Open until 7 pm', 'Book a visit'],
    ['Salon', 'salon near me', 'Studio Nine Salon', 'salon', 'Beauty salon', 'Open until 8 pm', 'See services'],
    ['Coaching', 'coaching centre near me', 'Bright Coaching', 'class', 'Coaching centre', 'Open until 6 pm', 'See courses'],
  ]
  let gi = 0,
    run = 0
  const cardG = () => {
    const g = G[gi],
      on = $('#gsw').checked
    $('#gcard').innerHTML = on
      ? `<img class="ph" src="/images/home/${g[3]}.avif" alt="" width="640" height="480"><div><h3>${g[2]}</h3><p>${g[4]}<br>${g[5]}</p><ul><li>Call</li><li>Directions</li><li>${g[6]}</li></ul><small>Example business</small></div>`
      : `<div class="ph">No photos</div><div><h3>${g[2]}</h3><p>Hours not added<br>No website<br>No services listed</p><small>Example business</small></div>`
  }
  const showG = async (i) => {
    const r = ++run
    gi = i
    $$('#gchips button').forEach((b, k) => b.setAttribute('aria-pressed', k == i))
    const m = $('.map'),
      q = $('#gq'),
      t = G[i][1]
    cardG()
    m.classList.remove('drop')
    void m.offsetWidth
    m.classList.add('drop')
    if (!calm)
      for (let k = 1; k <= t.length; k++) {
        q.textContent = t.slice(0, k)
        await wait(16)
        if (r != run) return
      }
    q.textContent = t
  }
  if ($('#gchips')) {
    $$('#gchips button').forEach((b, i) => {
      b.onclick = () => showG(i)
      b.setAttribute('aria-pressed', i == 0)
    })
    $('#gsw').onchange = () => fade($('#gcard'), cardG)
    cardG()
    seen($('.map'), () => showG(0), '-120px')
  }
  function roll(el, a, b, f, D0) {
    const id = (el._r = (el._r || 0) + 1),
      t0 = performance.now(),
      D = calm || a == b ? 1 : D0 || 420
    ;(function s(t) {
      if (el._r != id) return
      const k = Math.min(1, Math.max(0, (t - t0) / D))
      el.textContent = f(a + (b - a) * (1 - (1 - k) ** 3))
      k < 1 && requestAnimationFrame(s)
    })(a == b || calm ? t0 + 2 : t0)
  }

  // opening showcase
  let si = 0,
    stimer,
    held = calm,
    hover = 0
  let sr = 0
  const showS0 = async (i) => {
    const r = ++sr,
      p = P[(i + P.length) % P.length],
      b = $('#show'),
      d = $('#sd'),
      m = $('#sm')
    si = P.indexOf(p)
    clearTimeout(stimer)
    $$('.names button:not(#pause)').forEach((x, k) => x.setAttribute('aria-pressed', k == si))
    const L = P[(si + P.length - 1) % P.length],
      R = P[(si + 1) % P.length],
      next = [
        [d, `/images/home/${p[0]}-d.avif`],
        [m, `/images/home/${p[0]}-m.avif`],
        [$('#pl img'), `/images/home/t-${L[0]}.avif`],
        [$('#pr img'), `/images/home/t-${R[0]}.avif`],
      ]
    await Promise.all(next.map((x) => ready(x[1])))
    if (r != sr) return
    next.forEach(([el]) => ghost(el))
    b.classList.remove('go')
    void b.offsetWidth
    d.removeAttribute('srcset') // only the first project has a phone-size copy
    next.forEach(([el, src]) => (el.src = src))
    d.alt = p[1] + ' website on a computer'
    fade($('#surl'), () => ($('#surl').textContent = p[2]))
    b.classList.add('go')
    loop()
  }
  const loop = () => {
    clearTimeout(stimer)
    if (!held && !hover && !document.hidden) stimer = setTimeout(() => showS0(si + 1), 6200)
  }
  const pauseIcon = () => {
    $('#pause path').setAttribute('d', held ? 'M8 5v14l11-7z' : 'M7 5h4v14H7zM13 5h4v14h-4z')
    $('#pause').setAttribute('aria-label', held ? 'Play the slideshow' : 'Pause the slideshow')
  }
  if ($('#show')) {
    $$('.names button:not(#pause)').forEach((b, i) => (b.onclick = () => showS0(i)))
    $('#pl').onclick = () => showS0(si - 1)
    $('#pr').onclick = () => showS0(si + 1)
    $('#pause').onclick = () => {
      held = !held
      pauseIcon()
      loop()
    }
    pauseIcon()
    $('#show').onpointerenter = (e) => {
      if (e.pointerType == 'mouse') {
        hover = 1
        loop()
      }
    }
    $('#show').onpointerleave = () => {
      hover = 0
      loop()
    }
    document.addEventListener('visibilitychange', loop, { signal })
    watch((e) => {
      hover = e[0].isIntersecting ? 0 : 1
      loop()
    }).observe($('#show'))
  }
  // dashboards: example data only
  const wave = (b, t, w, n) =>
    Array.from({ length: 30 }, (_, i) => {
      const day = (i + 1) % 7
      return day == 0 ? Math.round(b * 0.66) : Math.round(b + t * i + w * Math.sin(i * 1.7) + n * Math.sin(i * 3.1))
    })
  const DY = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(2026, 10, 1 + i)
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  })
  const kpi = (a) =>
    `<div class="kp">${a.map(([v, l, m, id]) => `<div><b ${id ? `id="${id}"` : ''} data-v="${v}" data-m="${m || ''}">0</b>${l}</div>`).join('')}</div>`
  const fm = (m) => (v) => (m == 'r' ? inr(v) : Math.round(v) + (m || ''))
  const count = (ms = 1100) =>
    $$('.kp b').forEach((b) => {
      const v = +b.dataset.v
      roll(b, 0, v, fm(b.dataset.m), ms)
    })
  const chart = (title, data, money) =>
    `<div class="view" data-glide role="group" aria-label="View"><button aria-pressed="true" data-w="g">Graph</button><button aria-pressed="false" data-w="w">Today</button></div><div class="w1"><div class="ct"><h3>${title}</h3><button class="lk">Table</button><div class="rng" data-glide role="group" aria-label="Range"><button aria-pressed="false" data-r="7">7 days</button><button aria-pressed="true" data-r="30">30 days</button></div></div><div class="plot" tabindex="0" role="img"></div></div>`
  const f = (v) => (v >= 1000 ? (v / 1000).toFixed(v % 1000 ? 1 : 0) + 'k' : v)
  let CH = null,
    was = null,
    mr = 0
  const draw = (morph) => {
    if (!CH) return
    const el = $('.plot'),
      D = CH.data.slice(-CH.r),
      X = DY.slice(-CH.r),
      pre = CH.money ? '₹' : ''
    el.classList.toggle('tbl', CH.table)
    el.setAttribute('role', CH.table ? 'region' : 'img')
    if (CH.table) {
      el.setAttribute('aria-label', CH.title)
      el.innerHTML = `<table><thead><tr><th scope="col">Day</th><th scope="col">${CH.unit}</th></tr></thead><tbody>${D.map(
        (v, i) => `<tr><td>${X[i]}</td><td>${CH.money ? inr(v) : v}</td></tr>`,
      )
        .reverse()
        .join('')}</tbody></table>`
      return
    }
    const w = el.clientWidth,
      h = el.clientHeight,
      l = 44,
      r = CH.money ? 66 : 52,
      t = 16,
      b = 28,
      mx = Math.max(...D),
      st = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000, 2000, 2500, 5000, 10000, 20000].find((s) => mx / s <= 4),
      top = Math.ceil(mx / st) * st,
      x = (i) => l + (i * (w - l - r)) / (D.length - 1),
      y = (v) => t + (1 - v / top) * (h - t - b),
      pt = D.map((v, i) => `${x(i).toFixed(1)} ${y(v).toFixed(1)}`),
      ln = 'M' + pt.join('L')
    let g = ''
    for (let v = 0; v <= top; v += st)
      g += `<path d="M${l} ${y(v)}H${w - r}" stroke="#dde7fc"/><text x="${l - 10}" y="${y(v) + 5}" text-anchor="end">${pre + f(v)}</text>`
    const n = D.length - 1,
      ti = CH.r == 7 ? (w < 380 ? [0, 3, 6] : [0, 2, 4, 6]) : w < 380 ? [0, 14, 29] : [0, 7, 14, 21, 29]
    el.setAttribute(
      'aria-label',
      `${CH.title}. Latest ${CH.money ? inr(D[n]) : D[n]} on ${X[n]}, highest ${CH.money ? inr(mx) : mx}. Use left and right arrows to read each day.`,
    )
    el.innerHTML = `<svg viewBox="0 0 ${w} ${h}">${g}${ti.map((i) => `<text x="${x(i)}" y="${h - 6}" text-anchor="${i == 0 ? 'start' : i == n ? 'end' : 'middle'}">${X[i]}</text>`).join('')}<path class="ar" d="${ln}L${x(n)} ${y(0)}L${x(0)} ${y(0)}Z"/><path class="ln" pathLength="1" d="${ln}"/><circle cx="${x(n)}" cy="${y(D[n])}" r="5" fill="#1b50dc" stroke="#fff" stroke-width="2"/><text class="ev" x="${x(n) + 10}" y="${y(D[n]) + 5}">${pre + f(D[n])}</text><g class="cr" opacity="0"><path stroke="#7d9ae0" d="M0 ${t}V${h - b}"/><circle r="6" fill="#1b50dc" stroke="#fff" stroke-width="2.500"/></g></svg><div class="tip"></div>`
    // graph morph: read the old and new lines at the same 90 points and blend between them
    const now = (u) => {
        const q = u * n,
          i = Math.floor(q)
        return (D[i] + ((D[i + 1] ?? D[i]) - D[i]) * (q - i)) / top
      },
      old = was,
      id = ++mr
    was = now
    if (morph && old && !calm) {
      const li = $('.ln'),
        ar = $('.ar'),
        t0 = performance.now()
      el.classList.add('mo')
      const step = (tm) => {
        if (id != mr || !li.isConnected) return
        const k = Math.min(1, Math.max(0, (tm - t0) / 300)),
          e = 1 - (1 - k) ** 3
        if (k == 1) {
          li.setAttribute('d', ln)
          ar.setAttribute('d', `${ln}L${x(n)} ${y(0)}L${x(0)} ${y(0)}Z`)
          return
        }
        const ps = Array.from({ length: 91 }, (_, j) => {
          const u = j / 90,
            v = old(u) * (1 - e) + now(u) * e
          return `${(l + u * (w - l - r)).toFixed(1)} ${(t + (1 - v) * (h - t - b)).toFixed(1)}`
        }).join('L')
        li.setAttribute('d', 'M' + ps)
        ar.setAttribute('d', `M${ps}L${x(n)} ${y(0)}L${x(0)} ${y(0)}Z`)
        requestAnimationFrame(step)
      }
      step(t0)
    } else el.classList.remove('mo')
    let cur = n
    const c = $('.cr'),
      tp = $('.tip'),
      at = (i) => {
        cur = i = Math.max(0, Math.min(n, i))
        c.setAttribute('opacity', 1)
        c.firstChild.setAttribute('transform', `translate(${x(i)})`)
        c.lastChild.setAttribute('cx', x(i))
        c.lastChild.setAttribute('cy', y(D[i]))
        tp.innerHTML = `<b>${CH.money ? inr(D[i]) : D[i] + ' ' + CH.unit.toLowerCase()}</b>${X[i]}`
        tp.style.opacity = 1
        const tw = tp.offsetWidth
        tp.style.transform = `translate(${Math.max(0, Math.min(w - tw, x(i) - tw / 2))}px,${Math.max(0, y(D[i]) - 70)}px)`
      },
      off = () => {
        c.setAttribute('opacity', 0)
        tp.style.opacity = 0
      }
    el.onpointermove = el.onpointerdown = (e) =>
      at(Math.round((e.clientX - el.getBoundingClientRect().left - l) / ((w - l - r) / n)))
    el.onpointerleave = off
    el.onblur = off
    el.onkeydown = (e) => {
      const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
      if (k) {
        e.preventDefault()
        at(cur + k)
      }
    }
  }
  const setChart = (o) => {
    CH = { r: 30, ...o }
    const pn = $('#spanel')
    pn.dataset.v = 'g'
    $$('.view button').forEach(
      (b) =>
        (b.onclick = () => {
          $$('.view button').forEach((x) => x.setAttribute('aria-pressed', x == b))
          const box = b.dataset.w == 'g' ? $('.w2') : $('.w1')
          fade(box, () => {
            pn.dataset.v = b.dataset.w
            if (b.dataset.w == 'g') draw()
            if (!calm)
              (b.dataset.w == 'g' ? $('.w1') : $('.w2')).animate(
                [
                  { opacity: 0, translate: '0 6px' },
                  { opacity: 1, translate: '0 0' },
                ],
                { duration: 200, easing: 'cubic-bezier(.22,1,.36,1)' },
              )
          })
        }),
    )
    draw(1)
    $$('.rng button').forEach(
      (b) =>
        (b.onclick = () => {
          CH.r = +b.dataset.r
          $$('.rng button').forEach((x) => x.setAttribute('aria-pressed', x == b))
          draw(1)
        }),
    )
    $('.lk').onclick = (e) => {
      CH.table = !CH.table
      e.target.textContent = CH.table ? 'Graph' : 'Table'
      fade($('.plot'), () => draw())
    }
  }
  let rw = innerWidth
  addEventListener(
    'resize',
    () => {
      if (innerWidth != rw) {
        rw = innerWidth
        draw()
      }
    },
    { signal },
  )
  const upd = (id, to, m) => {
    const e = $('#' + id),
      a = +e.dataset.v
    e.dataset.v = to
    roll(e, a, to, fm(m))
  }
  const S = [
    [
      'Library',
      () => {
        const on = new Set([1, 2, 4, 5, 7, 8, 9, 12, 13, 15, 16, 18])
        $('#spanel').innerHTML =
          kpi([
            [12, 'seats taken', '', 'k1'],
            [186, 'students'],
            [74400, 'fees this month', 'r'],
            [6300, 'fees still due', 'r'],
          ]) +
          chart('Students in per day') +
          `<div class="w2"><h3>Seats right now</h3><div class="seats">${Array.from({ length: 18 }, (_, i) => `<button aria-pressed="${on.has(i + 1)}" aria-label="Seat ${i + 1}">${i + 1}</button>`).join('')}</div><p class="hint">Press a seat to fill it or free it.</p></div>`
        setChart({ title: 'Students in per day', unit: 'Students', data: wave(92, 1.1, 9, 5) })
        $$('.seats button').forEach(
          (b) =>
            (b.onclick = () => {
              b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true')
              upd('k1', $$('.seats [aria-pressed=true]').length)
            }),
        )
      },
    ],
    [
      'Clinic',
      () => {
        const all = ['Token 14, check-up', 'Token 15, cleaning', 'Token 16, follow-up', 'Token 17, X-ray']
        let q = [...all],
          n = 13
        $('#spanel').innerHTML =
          kpi([
            [13, 'token with the doctor', '', 'k1'],
            [4, 'waiting now', '', 'k2'],
            [412, 'patients this month'],
            [15, 'average wait', ' min'],
          ]) +
          chart('Patients seen per day') +
          '<div class="w2"><h3>Waiting room</h3><div class="rows" id="q"></div><button class="big" id="nx">Call next patient</button></div>'
        setChart({ title: 'Patients seen per day', unit: 'Patients', data: wave(14, 0.22, 3, 2) })
        const u = () => {
          $('#q').innerHTML =
            q
              .map((x, i) => `<div><span>${x}<small>${i ? 'About ' + i * 15 + ' minutes' : 'Next'}</small></span></div>`)
              .join('') || '<div><span>No one is waiting</span></div>'
          $('#nx').textContent = q.length ? 'Call next patient' : 'Start again'
        }
        u()
        $('#nx').onclick = () => {
          if (q.length) {
            q.shift()
            n++
          } else {
            q = [...all]
            n = 13
          }
          upd('k1', n)
          upd('k2', q.length)
          u()
        }
      },
    ],
    [
      'Shop',
      () => {
        const r = [
          ['Suit stitching', 'Due today', 3500],
          ['School uniforms', '2 days late', 4000],
          ['Curtain cloth', 'Due tomorrow', 1250],
        ]
        $('#spanel').innerHTML =
          kpi([
            [14200, 'received today', 'r', 'k1'],
            [8750, 'still to collect', 'r', 'k2'],
            [27, 'orders today'],
            [342000, 'sales this month', 'r'],
          ]) +
          chart('Sales per day') +
          `<div class="w2"><h3>Payments to collect</h3><div class="rows">${r.map((x) => `<div><span>${x[0]}<small>${x[1]}, ${inr(x[2])}</small></span><button aria-pressed="false" data-v="${x[2]}">Mark paid</button></div>`).join('')}</div><p class="hint">Mark one paid and watch the totals.</p></div>`
        setChart({
          title: 'Sales per day',
          unit: 'Sales',
          money: 1,
          data: wave(10400, 95, 1500, 700).map((v) => Math.round(v / 100) * 100),
        })
        $$('.rows button').forEach(
          (b) =>
            (b.onclick = () => {
              const on = b.getAttribute('aria-pressed') != 'true'
              b.setAttribute('aria-pressed', on)
              b.textContent = on ? 'Received' : 'Mark paid'
              const p = $$('.rows [aria-pressed=true]').reduce((s, b) => s + +b.dataset.v, 0)
              upd('k1', 14200 + p, 'r')
              upd('k2', 8750 - p, 'r')
            }),
        )
      },
    ],
  ]
  let dr = 0
  const showS = (i) => {
    pick($('#stabs'), i)
    if (!$('#spanel').firstChild) {
      S[i][1]()
      return count()
    }
    // Let the highlight paint first, then rebuild the panel. Only the last press counts.
    const r = ++dr
    requestAnimationFrame(() =>
      setTimeout(() => {
        if (r != dr) return
        S[i][1]()
        count(320)
        if (!calm)
          $$('.kp div,.w2 > *,.ct h3', $('#spanel')).forEach((e) =>
            e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' }),
          )
      }),
    )
  }
  if ($('#stabs')) {
    $$('#stabs button').forEach((b, i) => (b.onclick = () => showS(i)))
    tabs($('#stabs'))
    showS(0)
    seen(
      $('#spanel'),
      () => {
        draw()
        count()
      },
      '-140px',
    )
  }
  // chat bot
  const DAY = [
    ['10:00 am', 'Check-up'],
    ['11:00 am', ''],
    ['12:30 pm', 'Root canal'],
    ['4:30 pm', ''],
    ['6:00 pm', ''],
  ]
  let book = null,
    what = 'Check-up',
    br = 0
  const day = (n) => {
    $('#day').innerHTML = DAY.map(([t, w]) => {
      const me = book && book[0] == t
      return `<li class="${me ? 'new' : ''}"><b>${t}</b><span>${me ? book[1] + ', new' : w || 'Free'}</span></li>`
    }).join('')
    if (n) $('#toast').innerHTML = n
  }
  const B = {
    start: [
      'Hi! Welcome to Smile Dental. How can I help?',
      [
        ['Book a visit', 'book'],
        ['Prices', 'price'],
        ['Timings', 'time'],
        ['Talk to a person', 'human'],
      ],
    ],
    time: [
      'We are open Monday to Saturday, 10 am to 7 pm.',
      [
        ['Book a visit', 'book'],
        ['Prices', 'price'],
      ],
    ],
    price: [
      'A check-up is ₹300 and cleaning starts at ₹800. Shall I book one for you?',
      [
        ['Check-up', 'slot'],
        ['Cleaning', 'slot'],
        ['Not now', 'bye'],
      ],
    ],
    human: [
      'Sure. I have told the front desk, and they will message you here.',
      [
        ['Book a visit', 'book'],
        ['Start again', 'start'],
      ],
    ],
    book: [
      'Happy to. What is the visit for?',
      [
        ['Check-up', 'slot'],
        ['Cleaning', 'slot'],
        ['Tooth pain', 'slot'],
      ],
    ],
    slot: [
      'These times are free tomorrow. Which one suits you?',
      [
        ['11:00 am', 'ok'],
        ['4:30 pm', 'ok'],
        ['6:00 pm', 'ok'],
      ],
    ],
    ok: [
      'Done. {w} tomorrow at {t}. I will remind you in the morning.',
      [
        ['Change the time', 'slot'],
        ['Cancel it', 'no'],
        ['Thank you', 'bye'],
      ],
    ],
    no: [
      'No problem, I have cancelled it.',
      [
        ['Book a visit', 'book'],
        ['Start again', 'start'],
      ],
    ],
    bye: ['You are welcome. Message any time.', [['Start again', 'start']]],
    lost: [
      'I can help with bookings, prices and timings, or pass you to the front desk.',
      [
        ['Book a visit', 'book'],
        ['Prices', 'price'],
        ['Talk to a person', 'human'],
      ],
    ],
  }
  const clock = () => new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }),
    say = (t, me) => {
      const p = document.createElement('p'),
        c = document.createElement('time')
      p.textContent = t
      c.textContent = clock()
      p.append(c)
      if (me) p.className = 'me'
      $('#msgs').append(p)
      $('#msgs').scrollTop = 1e6
      return p
    }
  const go = async (k, said, quiet) => {
    const r = ++br,
      had = document.activeElement?.closest?.('#opts')
    if (k == 'start' && said) $('#msgs').textContent = ''
    else if (said) say(said, 1)
    if (k == 'slot' && ['Check-up', 'Cleaning', 'Tooth pain'].includes(said)) what = said
    $('#opts').textContent = ''
    const d = document.createElement('p')
    d.className = 'dots'
    d.innerHTML = '<i></i><i></i><i></i>'
    $$('.dots').forEach((x) => x.remove())
    $('#msgs').append(d)
    $('#msgs').scrollTop = 1e6
    $('#state').textContent = 'typing…'
    await wait(quiet ? 250 : 800)
    if (r != br) return
    d.remove()
    $('#state').textContent = 'online'
    say(B[k][0].replace('{t}', said).replace('{w}', what))
    if (k == 'ok') {
      book = [said, what]
      day(`<b>New booking</b>${what}, tomorrow at ${said}`)
    }
    if (k == 'no') {
      book = null
      day('<b>Booking cancelled</b>The time is free again.')
    }
    if (k == 'human') day('<b>A customer wants to talk</b>Reply when you are free.')
    B[k][1].forEach(([t, n]) => {
      const b = document.createElement('button')
      b.textContent = t
      b.onclick = () => go(n, t)
      $('#opts').append(b)
    })
    if (had) $('#opts button').focus({ preventScroll: true })
    $('#msgs').scrollTop = 1e6
  }
  if ($('#ask')) {
    day()
    go('start', '', 1)
    $('#ask').onsubmit = (e) => {
      e.preventDefault()
      const v = $('#askin').value.trim()
      if (!v) return
      $('#askin').value = ''
      const t = v.toLowerCase(),
        slot = DAY.find((x) => !x[1] && t.includes(x[0].split(' ')[0].replace(':00', '')))
      go(
        /cancel/.test(t)
          ? 'no'
          : /price|cost|much|charge|fee|kitn/.test(t)
            ? 'price'
            : /time|timing|open|close|when|kab/.test(t)
              ? 'time'
              : /person|human|call|doctor|talk/.test(t)
                ? 'human'
                : /book|visit|appoint|pain|clean|check/.test(t)
                  ? 'book'
                  : /thank|ok|bye/.test(t)
                    ? 'bye'
                    : /^(hi|hello|hey|namaste|sat sri akal)/.test(t)
                      ? 'lost'
                      : 'lost',
        v,
      )
    }
  }
  // accordion, questions, message builder
  $$('.qa').forEach((q) => {
    const b = q.querySelector('button')
    b.onclick = () => {
      const on = !q.classList.contains('on')
      $$('.qa').forEach((x) => {
        const y = x == q && on
        x.classList.toggle('on', y)
        x.querySelector('button').setAttribute('aria-expanded', y)
      })
    }
  })
  if ($('#moreq'))
    $('#moreq').onclick = (e) => {
      $('#qas').classList.add('all')
      const n = $('.qa.extra button')
      n.focus()
      e.target.remove()
    }
  if ($('#askme'))
    $('#askme').onsubmit = (e) => {
      e.preventDefault()
      const v = $('#myq').value.trim()
      if (!v) {
        $('#myq').focus()
        return
      }
      window.open(wa('Hi EaseBuilds, I have a question: ' + v), '_blank', 'noopener')
    }
  const need = () => {
    const v = $$('#need :checked').map((x) => x.value),
      t = v.length > 1 ? v.slice(0, -1).join(', ') + ' and ' + v.at(-1) : v[0]
    $('#go2').href = wa(
      v.length ? `Hi EaseBuilds, I need ${t} for my business.` : 'Hi EaseBuilds, I would like to talk about a project.',
    )
  }
  if ($('#need')) {
    $('#need').onchange = need
    need()
  }

  // video and posters
  if ($('#teaser')) {
    const T = $('#teaser')
    if (!calm && !navigator.connection?.saveData)
      watch((e) => (e[0].isIntersecting ? T.play().catch(() => {}) : T.pause()), { threshold: 0.35 }).observe(T)
    const dlg = $('#dlg')
    let from = null
    const flip = (back) => {
      const a = from.getBoundingClientRect(),
        b = dlg.getBoundingClientRect(),
        small = {
          opacity: 0,
          transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})`,
        },
        big = { opacity: 1, transform: 'none' }
      return dlg.animate(back ? [big, small] : [small, big], {
        duration: back ? 220 : 340,
        easing: back ? 'ease-in' : 'cubic-bezier(.22,1,.36,1)',
        fill: back ? 'forwards' : 'none',
      })
    }
    const openD = (el, h) => {
      from = el
      $('#dbody').innerHTML = h
      dlg.showModal()
      if (!calm) flip()
    }
    $('#play').onclick = () => {
      openD(
        $('.phone'),
        '<video src="/images/home/promo.mp4" poster="/images/home/promo.avif" controls autoplay playsinline width="608" height="1080"></video>',
      )
      T.pause()
    }
    $$('.post').forEach(
      (b) =>
        (b.onclick = () =>
          openD(b, `<img src="/images/home/post${b.dataset.p}.avif" alt="${b.firstElementChild.alt}" width="588" height="735">`)),
    )
    const shut = async () => {
      dlg.classList.add('bye')
      if (!calm) await flip(true).finished
      dlg.close()
      dlg.classList.remove('bye')
      dlg.getAnimations().forEach((x) => x.cancel())
      if (!calm && !navigator.connection?.saveData) T.play().catch(() => {})
    }
    $('#x').onclick = shut
    dlg.oncancel = (e) => {
      e.preventDefault()
      shut()
    }
    dlg.onclick = (e) => e.target == dlg && shut()
    dlg.onclose = () => ($('#dbody').textContent = '')
  }
  // review belt: a second copy closes the loop
  const belt = $('.belt')
  if (belt && !calm && !belt.classList.contains('on')) {
    const ul = belt.querySelector('ul').cloneNode(true)
    ul.setAttribute('aria-hidden', 'true')
    belt.firstElementChild.append(ul)
    belt.classList.add('on')
  }
  // price helper
  $$('#ctabs button').forEach(
    (b, i) =>
      (b.onclick = () => {
        $$('#ctabs button').forEach((x) => x.setAttribute('aria-pressed', x == b))
        fade($('#form'), () => $$('#form fieldset').forEach((x, k) => x.classList.toggle('on', k == i)))
      }),
  )
  let co = 0,
    cm = 0
  const calc = () => {
    const s = $$('#form :checked')
    let o = 0,
      m = 0,
      q = 0,
      f = 0,
      g = 0
    s.forEach(({ dataset: d }) => {
      const p = +d.p
      if (!p) q++
      else if (d.m) {
        m += p
        g = g || d.f
      } else {
        o += p
        f = f || d.f
      }
    })
    roll($('#one'), co, o, (v) => (f ? 'from ' : '') + inr(v))
    roll($('#mon'), cm, m, (v) => (g ? 'from ' : '') + inr(v))
    co = o
    cm = m
    $('#note').textContent = !s.length
      ? 'Tick a service to start.'
      : q
        ? `Plus ${q} custom ${q > 1 ? 'quotes' : 'quote'}, priced after we talk.`
        : 'These are our listed prices.'
    $('#send').href = wa(
      s.length
        ? 'Hi EaseBuilds, I am interested in:\n' + s.map((x) => '- ' + x.dataset.n).join('\n')
        : 'Hi EaseBuilds, I would like to talk about a project.',
    )
  }
  if ($('#form')) {
    $('#form').onchange = calc
    calc()
  }
  return () => {
    ctl.abort()
    obs.forEach((x) => x.disconnect())
    clearTimeout(stimer)
    stopGlide()
  }
}
