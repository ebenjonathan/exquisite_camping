import { chromium } from 'playwright-core'
const base = process.argv[2]
const routes = ['/', '/experiences', '/packages', '/build-your-experience', '/locations', '/gallery', '/about', '/blog', '/blog/haka-game-park-guide', '/blog/category/seasonal', '/faqs', '/book', '/policies', '/contact']
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] })
let fails = 0
for (const w of [390, 1440]) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } })
  for (const r of routes) {
    const errs = []
    const onC = (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 120)) }
    const onE = (e) => errs.push(e.message.slice(0, 120))
    page.on('console', onC); page.on('pageerror', onE)
    const resp = await page.goto(base + r, { waitUntil: 'networkidle' })
    if (r === '/build-your-experience') await page.waitForSelector('canvas', { timeout: 60000 }).catch(() => errs.push('no canvas'))
    const info = await page.evaluate(() => ({
      title: document.title,
      h1: document.querySelectorAll('h1').length,
      canonical: document.querySelector('link[rel=canonical]')?.href ?? '',
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      noAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
      ld: document.querySelectorAll('script[type="application/ld+json"]').length,
    }))
    page.off('console', onC); page.off('pageerror', onE)
    const ok = resp.status() === 200 && !errs.length && info.h1 === 1 && info.canonical && !info.overflow && !info.noAlt
    if (!ok) fails++
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${w} ${r.padEnd(28)} h1=${info.h1} ld=${info.ld} overflow=${info.overflow} noAlt=${info.noAlt} "${info.title.slice(0, 60)}" ${errs.join(' | ')}`)
  }
  await page.close()
}
await browser.close()
console.log(fails ? `${fails} failures` : 'all routes OK')
