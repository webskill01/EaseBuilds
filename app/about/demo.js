// About page: who you talk to, and the messages after launch.
import { fade } from '@/app/components/home/v2/motion'
import { show } from '@/app/components/inner/inner'
import { CHAT } from './data'

export default function init(root) {
  const press = (all, i) => all.forEach((x, k) => x.setAttribute('aria-pressed', k == i))
  const c = root.querySelector('#chn')
  root.querySelectorAll('#csel button').forEach(
    (b, i, all) =>
      (b.onclick = () => {
        press(all, i)
        c.dataset.s = i
        show(c.firstElementChild, i)
      }),
  )
  const say = root.querySelector('#say')
  root.querySelectorAll('#aq button').forEach(
    (b, i, all) =>
      (b.onclick = () => {
        press(all, i)
        fade(say, () => [...say.children].forEach((p, k) => (p.textContent = CHAT[i][k + 1])))
      }),
  )
}
