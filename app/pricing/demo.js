// Pricing page: what is included, and the two monthly prices.
import { fade } from '@/app/components/home/v2/motion'
import { waLink } from '@/lib/wa'

export default function init(root) {
  const $ = (s) => root.querySelector(s),
    $$ = (s) => [...root.querySelectorAll(s)]

  $$('#isel button').forEach(
    (b, i, all) =>
      (b.onclick = () => {
        all.forEach((x) => x.setAttribute('aria-pressed', x == b))
        $('#ilist').dataset.s = i
      }),
  )

  const put = (el, t) => el.textContent != t && fade(el, () => (el.textContent = t))
  const sum = () => {
    const on = $$('#fx :checked').map((x) => x.dataset),
      total = on.reduce((a, d) => a + +d.p, 0)
    put($('#fmon'), (on.some((d) => d.f) ? 'from ' : '') + '₹' + total.toLocaleString('en-IN'))
    put(
      $('#fnote'),
      on.length ? on.map((d) => d.n).join(' and ') + '. Stop whenever you like.' : 'Nothing switched on. You still own the site.',
    )
    $('#fsend').href = waLink(
      on.length
        ? 'Hi EaseBuilds, I am interested in:\n' + on.map((d) => '- ' + d.n).join('\n')
        : 'Hi EaseBuilds, I would like a price for a website.',
    )
  }
  $('#fx').onchange = sum
  sum()
}
