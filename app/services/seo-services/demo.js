// SEO page: the search results example and the self-check.
import { waLink as wa } from '@/lib/wa'
import { travel, fade } from '@/app/components/home/v2/motion'

// Which rows sit in the map pack and which below it, at each stage.
const STAGE = [
  [
    ['a', 'b', 'c'],
    ['y', 'd'],
  ],
  [
    ['a', 'b', 'y'],
    ['c', 'd'],
  ],
  [
    ['y', 'a', 'b'],
    ['c', 'd'],
  ],
]
const FIX = [
  'Verify your Google Business Profile',
  'Correct your profile category',
  'Ask happy customers for reviews',
  'Add recent photos and a post',
  'Make your name, address and phone match',
  'Make your site faster on phones',
  'Give each service its own page',
  'Set up Search Console and keep the login',
]

export default function init(root) {
  const $ = (s) => root.querySelector(s),
    $$ = (s) => [...root.querySelectorAll(s)]
  const rows = $$('#serp .rs'),
    by = Object.fromEntries(rows.map((r) => [r.dataset.k, r]))
  $$('#sst button').forEach(
    (b, i, all) =>
      (b.onclick = () => {
        all.forEach((x) => x.setAttribute('aria-pressed', x == b))
        travel(rows, () => {
          $('#pk').append(...STAGE[i][0].map((k) => by[k]))
          $('#og').append(...STAGE[i][1].map((k) => by[k]))
        })
      }),
  )
  const boxes = $$('#clist input'),
    fix = $('#sfix')
  const score = () => {
    const n = boxes.filter((x) => x.checked).length,
      i = boxes.findIndex((x) => !x.checked),
      t = i < 0 ? 'Nothing basic. Now it is about content and links' : FIX[i],
      miss = boxes.map((x, k) => (x.checked ? '' : '- ' + FIX[k])).filter(Boolean)
    $('#snum').textContent = n
    $('#ring').style.strokeDashoffset = 100 - (n / boxes.length) * 100
    if (fix.dataset.t != t) {
      fix.dataset.t = t
      fade(fix, () => (fix.textContent = t))
    }
    $('#ssend').href = wa(
      n && miss.length
        ? `Hi EaseBuilds, I would like a free SEO audit. I still need to:\n${miss.join('\n')}`
        : 'Hi EaseBuilds, I would like a free SEO audit.',
    )
  }
  fix.dataset.t = fix.textContent
  $('#clist').onchange = score
  score()
}
