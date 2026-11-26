#!/usr/bin/env node
// Screenshot slide click states, loaded directly.
// Usage (from the deck folder, dev server running):
//   node <skill>/scripts/shoot-states.mjs 1 4:0,1,2,3 6 --out shots [--reduced]
import { mkdirSync } from 'node:fs'
import { base, gotoState, launch, parseStates, slideLocator } from './_browser.mjs'

const args = process.argv.slice(2)
const outIdx = args.indexOf('--out')
const out = outIdx >= 0 ? args.splice(outIdx, 2)[1] : 'shots'
const reduced = args.includes('--reduced')
const states = parseStates(args.filter(a => !a.startsWith('--')))
mkdirSync(out, { recursive: true })

const { browser, page } = await launch()
if (reduced) await page.emulateMedia({ reducedMotion: 'reduce' })
for (const s of states) {
  await gotoState(page, s)
  const file = `${out}/${String(s.slide).padStart(2, '0')}-${s.clicks}.png`
  await slideLocator(page).screenshot({ path: file })
  console.log(file)
}
await browser.close()
console.log(`done (${base})`)
