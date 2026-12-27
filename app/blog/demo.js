// Blog list: search and topics, no page reload.
import { EASE, calm, travel } from '@/app/components/home/v2/motion'
import { waLink } from '@/lib/wa'
import copy from './copy'

export default function init(root) {
  copy(root)
  const $ = (s) => root.querySelector(s)
  const cards = [...$('#bl').children],
    q = $('#bq'),
    tabs = [...$('#bc').children].filter((x) => x.matches('button'))
  let topic = ''
  const run = () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean)
    const was = cards.filter((c) => !c.hidden)
    travel(was, () => {
      cards.forEach((c) => (c.hidden = !((!topic || c.dataset.c == topic) && words.every((w) => c.dataset.t.includes(w)))))
      // the wide first card only makes sense in the full list
      cards[0].classList.toggle('lead1', !topic && !words.length)
    })
    const now = cards.filter((c) => !c.hidden)
    if (!calm())
      now
        .filter((c) => !was.includes(c))
        .forEach((c) => c.animate([{ translate: '0 14px' }, { translate: '0 0' }], { duration: 240, easing: EASE }))
    $('#bn').textContent = `${now.length} article${now.length == 1 ? '' : 's'}`
    $('#b0').hidden = !!now.length
    if (!now.length && q.value.trim()) $('#bask').href = waLink(`Hi Nitin, I have a question about: ${q.value.trim()}`)
  }
  q.oninput = run
  tabs.forEach(
    (b) =>
      (b.onclick = () => {
        topic = b.dataset.c
        tabs.forEach((x) => x.setAttribute('aria-pressed', x == b))
        run()
      }),
  )
}
