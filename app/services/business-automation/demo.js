// Automation page: the example run, the hours counter and the per-person comparison.
import { waLink as wa } from '@/lib/wa'
import { calm as isCalm, fade } from '@/app/components/home/v2/motion'
import { FLOWS } from './flows'

export default function init(root) {
  const $ = (s) => root.querySelector(s),
    $$ = (s) => [...root.querySelectorAll(s)],
    calm = isCalm()
  let run = 0,
    timer
  const li = $$('#flow li'),
    wait = (t) => new Promise((r) => (timer = setTimeout(r, calm ? 0 : t)))
  const go = async () => {
    const r = ++run
    clearTimeout(timer)
    li.forEach((x) => x.classList.remove('on'))
    $('#fbar').style.transform = 'scaleY(0)'
    $('#frun').textContent = 'Running'
    await wait(220)
    for (let i = 0; i < li.length; i++) {
      if (r != run) return
      li[i].classList.add('on')
      $('#fbar').style.transform = `scaleY(${i / (li.length - 1)})`
      await wait(620)
    }
    if (r == run) $('#frun').textContent = 'Run it again'
  }
  $('#frun').onclick = go
  $$('#fsel button').forEach(
    (b, i, all) =>
      (b.onclick = () => {
        all.forEach((x) => x.setAttribute('aria-pressed', x == b))
        li.forEach((x, k) => {
          const s = x.querySelector('span')
          fade(s, () => {
            s.firstChild.textContent = FLOWS[i].steps[k][0]
            s.lastChild.textContent = FLOWS[i].steps[k][1]
          })
        })
        go()
      }),
  )
  go()

  const range = (el, min, max) => el.style.setProperty('--v', ((el.value - min) / (max - min)) * 100 + '%')
  const hr = $('#hr'),
    days = $$('#hdays i')
  const hours = () => {
    const h = +hr.value,
      d = Math.round((h * 52) / 8)
    range(hr, 1, 40)
    $('#hout').textContent = h == 1 ? '1 hour' : h + ' hours'
    $('#hyear').textContent = (h * 52).toLocaleString('en-IN') + ' hours'
    $('#hday').textContent = d + ' working days'
    days.forEach((x, i) => x.classList.toggle('on', i < d))
    $('#hsend').href = wa(
      `Hi EaseBuilds, we spend about ${h} ${h == 1 ? 'hour' : 'hours'} a week on manual work. What can be automated?`,
    )
  }
  hr.oninput = hours
  hours()
  const sr = $('#sr'),
    coins = $$('#scoins i')
  const seats = () => {
    const n = +sr.value
    range(sr, 1, 20)
    $('#sout').textContent = n == 1 ? '1 person' : n + ' people'
    $('#sper').textContent = n == 1 ? '1 payment a month' : n + ' payments a month'
    coins.forEach((x, i) => x.classList.toggle('on', i < n))
  }
  sr.oninput = seats
  seats()
  return () => {
    run++
    clearTimeout(timer)
  }
}
