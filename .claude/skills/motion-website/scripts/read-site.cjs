// Usage: node read-site.cjs <url> <outdir>
// Renders a (possibly client-side rendered) site and saves its text, links,
// accordion answers, inline images and a screenshot, for rebuilding it.
const { chromium } = require('playwright')
const fs = require('fs')
const path = require('path')

;(async () => {
  const [url, out = 'site-dump'] = process.argv.slice(2)
  if (!url) { console.error('usage: node read-site.cjs <url> <outdir>'); process.exit(1) }
  fs.mkdirSync(path.join(out, 'img'), { recursive: true })
  const b = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {})
  const p = await b.newPage({ viewport: { width: 1280, height: 800 }, ignoreHTTPSErrors: true })
  await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
  await p.waitForTimeout(2000)
  await p.screenshot({ path: path.join(out, 'home.png') })
  await p.screenshot({ path: path.join(out, 'full.png'), fullPage: true })

  fs.writeFileSync(path.join(out, 'text.txt'), await p.evaluate(() => document.body.innerText))
  const links = await p.evaluate(() => [...document.querySelectorAll('a')].map((a) => `${a.innerText.trim().slice(0, 50)} -> ${a.href}`))
  fs.writeFileSync(path.join(out, 'links.txt'), [...new Set(links)].join('\n'))

  const style = await p.evaluate(() => {
    const c = getComputedStyle(document.body)
    return { bg: c.backgroundColor, color: c.color, font: c.fontFamily, lang: document.documentElement.lang, dir: document.documentElement.dir }
  })
  fs.writeFileSync(path.join(out, 'style.json'), JSON.stringify(style, null, 2))

  // Images: decode data: URIs, try to download the rest (may be blocked by the network policy)
  const imgs = await p.evaluate(() => [...document.querySelectorAll('img')].map((i) => ({ src: i.src, alt: i.alt })))
  const report = []
  for (const [n, im] of imgs.entries()) {
    const file = path.join(out, 'img', `${n + 1}.jpg`)
    try {
      if (im.src.startsWith('data:')) fs.writeFileSync(file, Buffer.from(im.src.split(',')[1], 'base64'))
      else { const r = await p.request.get(im.src); if (!r.ok()) throw new Error(r.status()); fs.writeFileSync(file, await r.body()) }
      report.push(`${n + 1}.jpg ok — ${im.alt}`)
    } catch (e) { report.push(`${n + 1} FAILED (${e.message}) — ${im.alt} — ${im.src.slice(0, 100)}`) }
  }
  fs.writeFileSync(path.join(out, 'images.txt'), report.join('\n'))

  // Accordions: open each question one by one and capture the text that appears
  const qs = p.locator('details summary, [aria-expanded], #faq h3, #faq button')
  const answers = []
  for (let i = 0; i < (await qs.count()); i++) {
    const q = qs.nth(i)
    try {
      const before = await p.evaluate(() => document.body.innerText)
      await q.click({ timeout: 2000 }); await p.waitForTimeout(400)
      const after = await p.evaluate(() => document.body.innerText)
      const added = after.split('\n').filter((l) => l.trim() && !before.includes(l)).join('\n')
      if (added) answers.push(`### ${(await q.innerText()).trim()}\n${added}`)
    } catch { /* not clickable */ }
  }
  fs.writeFileSync(path.join(out, 'accordions.txt'), answers.join('\n\n'))

  console.log(`saved to ${out}: text.txt, links.txt, style.json, images.txt, accordions.txt, home.png, full.png`)
  console.log(report.join('\n'))
  await b.close()
})()
