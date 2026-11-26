#!/usr/bin/env node
// Count words per slide and check them against the `content:` limits in DESIGN.md.
// Vale checks sentences and lines; it has no notion of a slide, so this covers the per-slide budget.
// Usage: node scripts/slide-budget.mjs path/to/slides.md [more.md ...]
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const design = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'DESIGN.md'), 'utf8')
const block = design.match(/^content:\n((?:[ \t]+.*\n)+)/m)?.[1] ?? ''
const limit = (key) => {
  const m = block.match(new RegExp(`^\\s+${key}:\\s*(\\d+)`, 'm'))
  if (!m) throw new Error(`DESIGN.md frontmatter has no content.${key}`)
  return Number(m[1])
}
const MAX = {
  headline: limit('headline-max-words'),
  body: limit('body-max-words'),
  items: limit('list-max-items'),
  item: limit('list-item-max-words'),
  quote: limit('quote-max-words'),
  markers: limit('markers-per-slide'),
  numbers: limit('numbers-per-slide'),
  markerEvery: limit('marker-slides-one-in'),
}

const words = s => (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? []).length
const prose = s => s
  .replace(/<!--[\s\S]*?-->/g, '')          // speaker notes
  .replace(/```[\s\S]*?```/g, '')           // code blocks
  .replace(/<style[\s\S]*?<\/style>/g, '')
  .replace(/<[^>]+>/g, ' ')                 // tags and their attributes
  .replace(/`[^`]*`/g, 'code')              // inline code counts as one word

function slides(src) {
  const lines = src.split('\n')
  const out = []
  let cur = { fm: {}, body: [], line: 1 }
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim() !== '---') { cur.body.push(lines[i]); continue }
    // A separator. If key: value lines follow up to the next ---, that block is frontmatter.
    let j = i + 1
    const fm = {}
    while (j < lines.length && /^([A-Za-z][\w-]*:|[ \t]+\S|\s*$)/.test(lines[j]) && lines[j].trim() !== '---') {
      const m = lines[j].match(/^([A-Za-z][\w-]*):\s*(.*)$/)
      if (m) fm[m[1]] = m[2]
      j++
    }
    const isFm = j < lines.length && lines[j].trim() === '---' && Object.keys(fm).length > 0
    if (i > 0 || !isFm) out.push(cur)
    cur = { fm: isFm ? fm : {}, body: [], line: (isFm ? j : i) + 2 }
    if (isFm) i = j
  }
  out.push(cur)
  return out.filter(s => s.body.join('').trim() || Object.keys(s.fm).length)
}

let problems = 0
for (const file of process.argv.slice(2)) {
  const deck = slides(readFileSync(file, 'utf8'))
  let withMarker = 0
  deck.forEach((s, idx) => {
    const n = idx + 1
    const raw = s.body.join('\n')
    const layout = s.fm.layout ?? 'default'
    const text = prose(raw).split('\n')
    const heads = text.filter(l => /^#{1,2}\s/.test(l))
    const items = text.filter(l => /^\s*[-*]\s/.test(l)).concat(raw.match(/<li[\s>][\s\S]*?<\/li>/g)?.map(prose) ?? [])
    const rest = text.filter(l => !/^#{1,2}\s/.test(l)).join(' ')
    const markers = (raw.match(/<Marker[\s>]/g) ?? []).length
    const stats = (raw.match(/<Stat[\s>]/g) ?? []).length
    const issues = []
    for (const h of heads) if (words(h) > MAX.headline) issues.push(`headline has ${words(h)} words (max ${MAX.headline})`)
    if (layout === 'quote') {
      if (words(rest) > MAX.quote) issues.push(`quote has ${words(rest)} words (max ${MAX.quote})`)
    } else if (words(rest) > MAX.body) issues.push(`${words(rest)} words under the headline (max ${MAX.body}): split the slide`)
    if (items.length > MAX.items) issues.push(`${items.length} list items (max ${MAX.items})`)
    for (const it of items) if (words(it) > MAX.item) issues.push(`list item has ${words(it)} words (max ${MAX.item})`)
    if (markers > MAX.markers) issues.push(`${markers} markers (max ${MAX.markers})`)
    if (stats > MAX.numbers + 1) issues.push(`${stats} numbers (one, or two for a before/after)`)
    if (/[—–]/.test(prose(raw))) issues.push('dash in slide copy')
    if ('kicker' in s.fm) issues.push('`kicker:` no longer exists: put the point in the headline')
    if (!heads.length && !['quote'].includes(layout)) issues.push('no headline')
    if (markers) withMarker++
    const status = issues.length ? 'FAIL' : 'ok  '
    console.log(`${status} ${String(n).padStart(2)} ${layout.padEnd(11)} headline ${String(Math.max(0, ...heads.map(words))).padStart(2)}  body ${String(words(rest)).padStart(2)}${issues.length ? '\n        ' + issues.join('\n        ') : ''}`)
    problems += issues.length
  })
  const allowed = Math.ceil(deck.length / MAX.markerEvery)
  if (withMarker > allowed) {
    console.log(`FAIL ${withMarker} of ${deck.length} slides carry a marker (max ${allowed}, one in ${MAX.markerEvery})`)
    problems++
  }
  console.log(`${file}: ${deck.length} slides, ${problems ? `${problems} problem(s)` : 'within budget'}`)
}
process.exit(problems ? 1 : 0)
