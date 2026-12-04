// Visual reference audit: render each preset from its photo's viewpoint and
// place it beside the original photograph.
// Usage: node compare.mjs <baseUrl> <repoDir> [suffix] [evening]
import { chromium } from 'playwright-core'
import { readFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'

const [base, repo, suffix = '', evening = ''] = process.argv.slice(2)
const outDir = path.join(repo, 'docs', 'qa')
mkdirSync(outDir, { recursive: true })

const SHOTS = [
  { id: 'red-blush-romantic', photo: 'ec-spring', pos: [0, 1.45, 5.9], target: [0, 1.0, 0.3], fov: 50, aspect: 1 },
  { id: 'pink-celebration', photo: 'ec-pink', pos: [1.05, 1.05, 2.45], target: [-0.55, 0.95, -1.2], fov: 62, aspect: 0.75 },
  { id: 'orange-blue-outdoor', photo: 'ec-fall-setup', pos: [0.25, 0.75, 5.6], target: [0.15, 1.35, 0], fov: 58, aspect: 0.75 },
  ...(evening ? [{ id: 'red-blush-romantic', photo: 'ec-night', pos: [0, 1.6, 6.3], target: [0, 0.9, 0.3], fov: 50, aspect: 0.75, night: true }] : []),
]

const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] })

for (const s of SHOTS) {
  const h = 1000
  const w = Math.round(h * s.aspect) + 520 // panel on the right is 30rem-ish
  const page = await browser.newPage({ viewport: { width: Math.max(w, 1100), height: h } })
  await page.goto(`${base}/build-your-experience?preset=${s.id}`, { waitUntil: 'networkidle', timeout: 120000 })
  await page.waitForFunction(() => typeof window.__ecSetView === 'function', null, { timeout: 120000 })
  await page.waitForTimeout(2500)
  if (s.night) {
    await page.click('[aria-label="Scene options"] button:has-text("Day")')
    await page.waitForTimeout(1500)
  }
  await page.evaluate(({ pos, target, fov }) => window.__ecSetView(pos, target, fov), s)
  await page.waitForTimeout(2500)
  // hide the overlay controls for a clean render
  await page.addStyleTag({ content: '[aria-label="Camera view"],[aria-label="Scene options"],button[aria-label="Reset camera"],p[aria-hidden="true"]{visibility:hidden!important}' })
  await page.waitForTimeout(300)
  const renderPath = path.join(outDir, `render-${s.photo}${suffix}.jpg`)
  await page.locator('canvas').first().screenshot({ path: renderPath, type: 'jpeg', quality: 85 })
  await page.close()

  const photoB64 = readFileSync(path.join(repo, 'public', 'photos', `${s.photo}-800.jpg`)).toString('base64')
  const renderB64 = readFileSync(renderPath).toString('base64')
  const cw = 640
  const ch = Math.round(cw / s.aspect)
  const html = `<!doctype html><html><body style="margin:0;background:#1C1F17;font:600 18px system-ui;color:#FBF8F2">
    <div style="display:flex;gap:16px;padding:16px">
      <figure style="margin:0"><img src="data:image/jpeg;base64,${photoB64}" style="width:${cw}px;height:${ch}px;object-fit:cover;display:block"><figcaption style="padding-top:10px">Reference photo · ${s.photo}.jpg</figcaption></figure>
      <figure style="margin:0"><img src="data:image/jpeg;base64,${renderB64}" style="width:${cw}px;height:${ch}px;object-fit:cover;display:block"><figcaption style="padding-top:10px">3D preset · ${s.id}${s.night ? ' (evening)' : ''}</figcaption></figure>
    </div></body></html>`
  const cmp = await browser.newPage({ viewport: { width: cw * 2 + 48, height: ch + 64 } })
  await cmp.setContent(html)
  await cmp.screenshot({ path: path.join(outDir, `compare-${s.photo}${suffix}.jpg`), type: 'jpeg', quality: 82, fullPage: true })
  await cmp.close()
  console.log('done', s.photo)
}
await browser.close()
