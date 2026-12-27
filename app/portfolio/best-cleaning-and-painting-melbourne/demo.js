// Case study: what time it is in Patiala when it is a given time in Melbourne.
export default function init(root) {
  const $ = (s) => root.querySelector(s),
    r = $('#mt'),
    bs = [...root.querySelectorAll('#dst button')]
  const clock = (h) => `${Math.floor(h) % 12 || 12}:${h % 1 ? '30' : '00'} ${h < 12 ? 'am' : 'pm'}`
  const draw = () => {
    const h = +r.value,
      p = h - (bs[0].getAttribute('aria-pressed') == 'true' ? 5.5 : 4.5)
    r.style.setProperty('--v', ((h - 7) / 15) * 100 + '%')
    $('#mout').textContent = clock(h)
    $('#pout').textContent = clock(p)
    $('#pmsg').textContent =
      p < 9
        ? 'Still early in Patiala. Send a message and it will be waiting.'
        : h > 20
          ? 'Late for you, daytime in Patiala. A message works best.'
          : 'Daytime for both. A good time for a call.'
  }
  const season = (i) => {
    bs.forEach((x, k) => x.setAttribute('aria-pressed', k == i))
    draw()
  }
  bs.forEach((b, i) => (b.onclick = () => season(i)))
  r.oninput = draw
  // Start on whichever season Melbourne is in today.
  season(/11/.test(new Date().toLocaleString('en', { timeZone: 'Australia/Melbourne', timeZoneName: 'shortOffset' }).split('GMT')[1]) ? 0 : 1)
}
