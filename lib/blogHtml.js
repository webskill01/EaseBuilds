// Articles were written with one-off utility classes in every colour. This keeps
// the words and the structure, and swaps the classes for a handful of names that
// app/blog/blog.css styles in one place. Runs at build time only.
const EMOJI = /(?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{23F1}\u{2B50}\u{274C}\u{2705}]\u{FE0F}?)\s*/gu

const TEMPLATE =
  /<div class="bg-gray-50 border border-gray-200 rounded-lg p-5 mb-4">\s*<p class="text-sm font-semibold text-gray-500 mb-2">([^<]*)<\/p>\s*<p class="[^"]*">([\s\S]*?)<\/p>/g

const has = (c, ...words) => words.every((w) => c.includes(w))

function rename(c) {
  if (has(c, 'text-white', 'rounded-lg', 'text-center')) return 'cta'
  if (has(c, 'inline-block', 'rounded-lg')) return 'b'
  if (has(c, 'overflow-x-auto')) return 'tw'
  if (has(c, 'grid ')) return 'cols'
  if (has(c, 'border-l-4', 'pl-4')) return 'pt'
  if (has(c, 'rounded-lg', 'p-') || has(c, 'rounded-2xl', 'p-') || has(c, 'border-l-4')) return 'box'
  if (has(c, 'flex items-start')) return 'fl'
  if (has(c, 'font-mono')) return 'mono'
  if (has(c, 'font-semibold', '-900')) return 'lead'
  if (/font-bold (mb-2|text-\w+-900)/.test(c)) return 'lead'
  if (/^(tpl|tph|tpx|cp|b)$/.test(c)) return c
  return ''
}

export function articleHtml(html) {
  return html
    .replace(
      TEMPLATE,
      '<div class="tpl"><div class="tph"><p>$1</p><button type="button" class="cp">Copy</button></div><p class="tpx">$2</p>',
    )
    .replace(EMOJI, '')
    .replace(/<li>\s*[✓•]\s*/g, '<li>')
    .replace(/ class(?:Name)?="([^"]*)"/g, (_, c) => (rename(c) ? ` class="${rename(c)}"` : ''))
    .replace(/ class="tw"/g, ' class="tw" tabindex="0" role="region" aria-label="Table"')
    .replace(/\s*\n\s*/g, '\n')
}

// The message inside one template box, by the start of its label.
export function template(post, label) {
  const hit = [...post.content.matchAll(TEMPLATE)].find((m) => m[1].startsWith(label + ' '))
  if (!hit) throw new Error(`No "${label}" in ${post.slug}`)
  return hit[2].replace(/\s+/g, ' ').trim()
}

export const day = (d, month = 'long') =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' })
