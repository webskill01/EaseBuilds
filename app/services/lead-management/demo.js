// EaseBot page: pad and list, the team chat with its live sheet, the app and the price.
import { fade } from '@/app/components/home/v2/motion'
import { BIZ } from './data'

export default function init(root) {
  const $ = (s) => root.querySelector(s),
    $$ = (s) => [...root.querySelectorAll(s)],
    press = (all, b) => all.forEach((x) => x.setAttribute('aria-pressed', x == b)),
    timers = []

  const ps = $$('#psel button')
  const pad = (i) => {
    press(ps, ps[i])
    $('#pad').dataset.s = i
  }
  let touched = 0
  ps.forEach(
    (b, i) =>
      (b.onclick = () => {
        touched = 1
        pad(i)
      }),
  )
  timers.push(setTimeout(() => touched || pad(1), 1800))

  // Plain text only: every bubble is set with textContent.
  const box = $('#tmsg'),
    rows = $('#rows'),
    seen = new Map([[0, rows.firstElementChild]])
  const add = (text, cls, strong) => {
    const p = document.createElement('p')
    if (cls) p.className = cls
    if (strong) {
      const b = document.createElement('b')
      b.textContent = strong + ' '
      p.append(b)
    }
    p.append(text)
    box.append(p)
    box.scrollTop = 1e6
    return p
  }
  const row = (i, sent, due) => {
    const g = BIZ[i]
    let r = seen.get(i)
    if (!r) {
      r = document.createElement('tr')
      r.className = 'new'
      ;[g.who, g.num, '', ''].forEach((t) => (r.insertCell().textContent = t))
      rows.prepend(r)
      seen.set(i, r)
    }
    ;[
      [2, sent],
      [3, due],
    ].forEach(([k, t]) => {
      if (r.cells[k].textContent != t) fade(r.cells[k], () => (r.cells[k].textContent = t))
    })
  }
  const keys = (i) => {
    $('#keys').replaceChildren(
      ...BIZ[i].keys.map((k) => {
        const b = document.createElement('button')
        b.type = 'button'
        b.textContent = k.k
        b.onclick = () => {
          add(k.k, 'me')
          const p = add('', 'wa', 'WhatsApp message ready')
          const t = document.createElement('span')
          t.textContent = k.m
          const s = document.createElement('button')
          s.type = 'button'
          s.textContent = 'Send from your number'
          s.onclick = () => {
            s.disabled = true
            s.textContent = 'Sent'
            row(i, k.k, k.k == 'Ask for Review' ? 'Done' : 'In 2 days')
          }
          p.append(t, s)
          box.scrollTop = p.offsetTop - 12
        }
        return b
      }),
    )
  }
  const start = (i) => {
    const g = BIZ[i]
    $('#tbiz').textContent = g.biz
    box.replaceChildren()
    add(`${g.who} ${g.num}`, 'me')
    add(`What should I send ${g.who}?`, '', seen.has(i) ? 'Already on your list.' : 'Saved.')
    keys(i)
    if (!seen.has(i)) row(i, 'Nothing yet', 'Today')
  }
  $$('#bchips button').forEach(
    (b, i, all) =>
      (b.onclick = () => {
        press(all, b)
        fade($('.tg'), () => start(i))
      }),
  )
  keys(0)

  $('#xchips').addEventListener('panel', ({ detail }) => ($('#ph').dataset.s = detail))

  const pr = $('#pr')
  const price = () => {
    const n = +pr.value
    pr.style.setProperty('--v', ((n - 1) / 19) * 100 + '%')
    $('#pout').textContent = n == 1 ? '1 person' : n + ' people'
    $('#pnote').textContent =
      n == 1
        ? 'One bill. Add people later and it is still one bill.'
        : `One bill for ${n} people. Charged per person, it would be ${n} bills.`
  }
  pr.oninput = price
  price()
  const once = $('#pset').textContent
  $$('#pay button').forEach(
    (b, i, all) =>
      (b.onclick = () => {
        press(all, b)
        fade($('#pset'), () => ($('#pset').textContent = i ? 'Free' : once))
      }),
  )
  return () => timers.forEach(clearTimeout)
}
