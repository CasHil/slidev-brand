#!/usr/bin/env node
// Prove that animated slides are deterministic: stepping forward click by click
// (and back again) must land on exactly the same pixels as loading that click directly.
// Usage (from the deck folder, dev server running):
//   node <skill>/scripts/verify-clicks.mjs 4:3 5:2 7:2
// Each argument is slide:totalClicks. Exit code 1 if any state differs.
import { base, gotoState, launch, slideLocator } from './_browser.mjs'

const targets = process.argv.slice(2).map((a) => {
  const [slide, total] = a.split(':').map(Number)
  return { slide, total }
})

const { browser, page } = await launch()
let failed = 0

async function shot() {
  await page.waitForTimeout(1600)
  return slideLocator(page).screenshot()
}

for (const { slide, total } of targets) {
  const direct = []
  for (let c = 0; c <= total; c++) {
    await gotoState(page, { slide, clicks: c })
    direct.push(await shot())
  }
  // Step forward from click 0, then back down.
  await gotoState(page, { slide, clicks: 0 })
  const report = []
  for (let c = 1; c <= total; c++) {
    await page.keyboard.press('ArrowRight')
    const same = (await shot()).equals(direct[c])
    report.push(`fwd ${c}:${same ? 'ok' : 'DIFF'}`)
    if (!same) failed++
  }
  for (let c = total - 1; c >= 0; c--) {
    await page.keyboard.press('ArrowLeft')
    const same = (await shot()).equals(direct[c])
    report.push(`back ${c}:${same ? 'ok' : 'DIFF'}`)
    if (!same) failed++
  }
  console.log(`slide ${slide}: ${report.join(' ')}`)
}

await browser.close()
console.log(failed ? `FAILED (${failed} states differ) on ${base}` : 'ok')
process.exit(failed ? 1 : 0)
