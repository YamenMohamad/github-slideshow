// Usage: node screenshot.cjs <url> <outdir> [sectionId,sectionId,...]
// Takes desktop shots of the hero and each section, a mobile shot, and reports
// console errors plus horizontal overflow on a 390px phone.
const { chromium } = require('playwright')
const path = require('path')

;(async () => {
  const [url, out = '.', ids = ''] = process.argv.slice(2)
  if (!url) { console.error('usage: node screenshot.cjs <url> <outdir> [ids]'); process.exit(1) }
  const b = await chromium.launch()
  const errs = []
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } })
  p.on('pageerror', (e) => errs.push(e.message))
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
  await p.goto(url, { waitUntil: 'networkidle' })
  await p.waitForTimeout(2800)
  await p.screenshot({ path: path.join(out, 'desktop-hero.png') })
  for (const id of ids.split(',').filter(Boolean)) {
    await p.evaluate((i) => document.getElementById(i)?.scrollIntoView({ behavior: 'instant' }), id)
    await p.waitForTimeout(1600)
    await p.screenshot({ path: path.join(out, `desktop-${id}.png`) })
  }
  const m = await b.newPage({ viewport: { width: 390, height: 844 } })
  await m.goto(url, { waitUntil: 'networkidle' })
  await m.waitForTimeout(2800)
  await m.screenshot({ path: path.join(out, 'mobile-hero.png') })
  await m.evaluate(() => window.scrollTo(600, 0))
  const scrollX = await m.evaluate(() => window.scrollX)
  console.log('console errors:', errs.length ? errs : 'none')
  console.log('mobile sideways scroll:', scrollX === 0 ? 'none ✓' : `${scrollX}px ✗ (add overflow-x: clip to html and body)`)
  await b.close()
})()
