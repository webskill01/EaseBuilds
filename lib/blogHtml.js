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
  if (/^(tpl|tph|tpx|cp|b|lead|box|box fillb|cta|cols|tw)$/.test(c)) return c
  return ''
}

// Blanks that stay the same in every message, so a reader fills them in once.
const ONCE = {
  'School name': 'n',
  'Institute name': 'n',
  'Business name': 'n',
  'विद्यालय का नाम': 'n',
  'संस्थान का नाम': 'n',
  'व्यवसाय का नाम': 'n',
  'Your name': 'y',
  'आपका नाम': 'y',
  'UPI ID': 'u',
  phone: 'p',
  Phone: 'p',
  फ़ोन: 'p',
}
const once = Object.fromEntries(Object.entries(ONCE).map(([k, v]) => [k.normalize('NFC'), v]))
const blanks = (text) =>
  text.replace(/\[([^\]]+)\]/g, (all, k) => {
    const id = once[k.normalize('NFC')]
    return id ? `<span data-k="${id}">${all}</span>` : all
  })
const field = (id, label) =>
  `<label>${label}<input data-f="${id}" maxlength="60" autocomplete="off"></label>`
const fillBox = (name) =>
  `<div class="box fillb"><p class="lead">Fill these in once and every sample below updates</p><div>${field('n', name)}${field('y', 'Your name')}${field('u', 'UPI ID')}${field('p', 'Phone')}</div><p>This stays on your screen. Nothing is saved or sent.</p></div>`

// Each cell carries its column name, so on phones a row can stack as a labelled card.
const labelled = (table) => {
  const heads = [...table.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim())
  return table.replace(/<tr[^>]*>[\s\S]*?<\/tr>/g, (row) => {
    let i = 0
    return row.replace(/<td/g, () => `<td data-l="${heads[i++]?.replace(/"/g, '&quot;') ?? ''}"`)
  })
}

export function articleHtml(html) {
  return html
    .replace(
      TEMPLATE,
      (_, label, text) =>
        `<div class="tpl"><div class="tph"><p>${label}</p><button type="button" class="cp">Copy</button></div><p class="tpx">${blanks(text)}</p>`,
    )
    .replace(/<!--fill:([^>]*?)-->/, (_, name) => fillBox(name))
    .replace(/<table[\s\S]*?<\/table>/g, labelled)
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
