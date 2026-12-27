// Copy buttons on message templates, shared by the list and the articles.
export default function copy(root) {
  root.querySelectorAll('.cp').forEach((b) => {
    let t = 0
    b.onclick = async () => {
      let ok = true
      // textContent, with the line breaks put back: a hidden panel has no innerText
      const box = b.closest('.tpl').querySelector('.tpx').cloneNode(true)
      box.querySelectorAll('br').forEach((x) => x.replaceWith('\u0001'))
      const text = box.textContent
        .replace(/\s+/g, ' ')
        .replace(/ ?\u0001 ?/g, '\n')
        .trim()
      await navigator.clipboard.writeText(text).catch(() => (ok = false))
      b.textContent = ok ? 'Copied' : 'Select it'
      clearTimeout(t)
      t = setTimeout(() => (b.textContent = 'Copy'), 1800)
    }
  })
}
