// Shared helpers. Run scripts from the deck folder so playwright-chromium resolves from its node_modules.
import { createRequire } from 'node:module'
import { join } from 'node:path'

const require = createRequire(join(process.cwd(), 'package.json'))

export async function launch() {
  const { chromium } = require('playwright-chromium')
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 2 })
  return { browser, page }
}

export function parseStates(args) {
  // "4:0,1,2" -> [{slide:4, clicks:0}, ...]; "6" -> [{slide:6, clicks:0}]
  return args.flatMap((a) => {
    const [slide, clicks = '0'] = a.split(':')
    return clicks.split(',').map(c => ({ slide: Number(slide), clicks: Number(c) }))
  })
}

export const base = process.env.DECK_URL ?? 'http://localhost:3030'

/** Load a slide state directly, in the clean "export" view without controls. */
export async function gotoState(page, { slide, clicks }) {
  await page.goto(`${base}/${slide}?clicks=${clicks}&embedded=true`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(1600)
}

export function slideLocator(page) {
  return page.locator('#slide-content').first()
}
