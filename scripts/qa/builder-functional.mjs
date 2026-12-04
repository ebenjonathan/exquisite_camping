// Functional browser test for /build-your-experience.
import { chromium } from 'playwright-core'

const base = process.argv[2] ?? 'http://localhost:3100'
const width = +(process.argv[3] ?? 1440)
const height = +(process.argv[4] ?? 900)
const results = []
const check = (name, ok, detail = '') => results.push({ name, ok: !!ok, detail })

const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] })
const ctx = await browser.newContext({ viewport: { width, height } })
const page = await ctx.newPage()
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
// Scroll targets to the middle of the screen before tapping (the 3D viewport is sticky on mobile).
const origClick = page.click.bind(page)
page.click = async (sel, opts) => {
  await page.locator(sel).first().evaluate((el) => { if (el.closest('[role="dialog"]')) return; const r = el.getBoundingClientRect(); window.scrollBy(0, r.top - window.innerHeight * 0.66) }).catch(() => {})
  await page.waitForTimeout(120)
  return origClick(sel, opts)
}
const tapLoc = async (loc) => {
  await loc.evaluate((el) => { if (el.closest('[role="dialog"]')) return; const r = el.getBoundingClientRect(); window.scrollBy(0, r.top - window.innerHeight * 0.66) }).catch(() => {})
  await page.waitForTimeout(120)
  return loc.click()
}
await page.addInitScript(() => {
  window.__opened = []
  window.open = (u) => { window.__opened.push(String(u)); return null }
})

const ref = async () => (await page.locator('summary span.font-mono, p.font-mono').first().textContent())?.trim()
const step = async (name) => { await page.click(`nav[aria-label="Builder steps"] button:has-text("${name}")`); await page.waitForTimeout(250) }
const summaryText = async () => {
  const d = page.locator('details:has(summary:has-text("Your setup so far"))')
  if (await d.count()) { if (!(await d.evaluate((el) => el.open))) await tapLoc(d.locator('summary')); return d.innerText() }
  return page.locator('section[aria-labelledby="step-title"]').innerText()
}

try {
await page.goto(`${base}/build-your-experience?preset=red-blush-romantic`, { waitUntil: 'networkidle', timeout: 120000 })
await page.waitForSelector('canvas', { timeout: 120000 })
await page.waitForTimeout(3000)
check('3D canvas renders', await page.locator('canvas').count() === 1)
check('Preset loads (red & blush)', (await page.locator('button[aria-pressed="true"]:has-text("Red & blush romantic")').count()) === 1)
const ref0 = await ref()
check('Reference code shown', /^EC-S[0-9A-Z]{6}$/.test(ref0 ?? ''), ref0)

// Tent switching
await step('Tent')
await page.click('button:has-text("Large tent")')
await page.waitForTimeout(400)
const refL = await ref()
check('Switching to large tent updates config', refL?.startsWith('EC-L'), refL)

// Beds: add single bed in the large tent
await step('Beds')
await page.click('button[aria-label="Add Extra single bed"]')
await page.waitForTimeout(300)
const meter = await page.locator('[role="meter"]').first().getAttribute('aria-valuenow')
check('Capacity meter reflects back-row use', Number(meter) > 4, `used ${meter} m`)

// Back to standard: the engine removes what no longer fits and offers undo
await step('Tent')
await page.click('button:has-text("Standard tent")')
await page.waitForTimeout(400)
const toast = await page.locator('[aria-live="polite"] >> text=Removed to make it fit').count()
check('Switching to the standard tent removes items that do not fit, with notice', toast > 0)

// Lounger limit when the standard tent is full
await step('Seating')
const loungerPlus = page.locator('button[aria-label="More Reclining lounge chair"]')
const plusDisabled = await loungerPlus.isDisabled()
check('Cannot add loungers beyond the space in the standard tent', plusDisabled)

// Colours
await step('Bedding')
await page.click('fieldset:has(legend:text-is("Throw blanket")) label:has-text("Blue")')
await page.waitForTimeout(250)
check('Throw colour change appears in summary', /Throw blanket\s*·\s*Blue/.test(await summaryText()))

// Flowers
await step('Flowers')
await page.click('label:has-text("Garden bouquet")')
await page.click('label:has-text("Real")')
await page.waitForTimeout(250)
check('Bouquet selection appears in summary', /Garden bouquet\s*·\s*Real flowers/.test(await summaryText()))

// Balloons
await step('Balloons')
await page.click('fieldset:has(legend:text-is("Main colour")) label:has-text("Yellow")')
await page.click('label:has-text("Hanging inside") input')
await page.waitForTimeout(250)
check('Balloon colour and placement appear in summary', /Yellow · .*hanging inside/i.test(await summaryText()))

// Lamps need surfaces: remove all tables and check the lamp limit
await step('Seating')
for (const n of ['Side table (bedside)', 'Low coffee table', 'Foldable table']) {
  const b = page.locator(`button[aria-label="Remove ${n}"]`)
  if (await b.count()) await tapLoc(b)
}
const xMinus = page.locator('button[aria-label="Fewer Black X-frame side table (outdoor)"]')
while (!(await xMinus.isDisabled())) await tapLoc(xMinus)
await step('Review')
const issues = await page.locator('section[aria-labelledby="step-title"] li:has-text("need")').count()
check('Removing tables flags lamps that need a surface', issues > 0)
const sendDisabled = await page.locator('button:has-text("Create my glamping experience")').isDisabled()
check('Enquiry is blocked while the arrangement is impossible', sendDisabled)
await step('Comfort')
const lampMinus = page.locator('button[aria-label="Fewer Bedside lamps"]')
while (!(await lampMinus.isDisabled())) await tapLoc(lampMinus)
const lampPlusDisabled = await page.locator('button[aria-label="More Bedside lamps"]').isDisabled()
check('Lamps cannot be added without a table', lampPlusDisabled)
await step('Seating')
await page.click('button[aria-label="Add Side table (bedside)"]')
await step('Review')
const remaining = await page.locator('section[aria-labelledby="step-title"] li:has-text("need")').innerText().catch(() => '')
check('Re-adding a table leaves one clear, actionable issue', /extra vase arrangements needs a table/.test(remaining), remaining.trim())
await step('Flowers')
const vMinus = page.locator('button[aria-label="Fewer Extra vase arrangements"]')
while (!(await vMinus.isDisabled())) await tapLoc(vMinus)

// Gas cooker and price
await step('Comfort')
await page.click('button[aria-label="Add Portable gas cooker"]')
await step('Fun')
await page.click('button[aria-label="Add Projector & outdoor movie night"]')
await step('Review')
const reviewText = await page.locator('section[aria-labelledby="step-title"]').innerText()
check('Confirmed price shown only for priced items', /Projector & outdoor movie night[^\n]*\n?\s*\$30/.test(reviewText) && /Custom quotation required/.test(reviewText))

// Select an object in 3D: click the bed where it is drawn on screen
await page.click('[aria-label="Camera view"] button:text-is("Front")')
await page.waitForTimeout(1800)
const box = await page.locator('canvas').boundingBox()
const [bx, by] = await page.evaluate(() => window.__ecProject([1.14, 0.47, -0.3]))
await page.mouse.click(box.x + bx, box.y + by)
await page.waitForTimeout(500)
const current = await page.locator('nav[aria-label="Builder steps"] button[aria-current="step"]').innerText()
check('Clicking the bed in the 3D scene opens the Beds step', /Beds/.test(current), current.replace(/\s+/g, ' '))

// Enquiry
await step('Review')
const finalRef = await ref()
await page.click('button:has-text("Create my glamping experience")')
await page.fill('#enq-name', 'QA Tester')
await page.fill('#enq-wa', '+263 77 000 0000')
await page.fill('#enq-date', '2027-03-14')
await page.click('label:has-text("Night")')
await page.fill('#enq-guests', '2')
await page.selectOption('#enq-venue', { index: 1 })
await page.selectOption('#enq-occ', 'Birthday')
await page.click('button:has-text("Send on WhatsApp")')
await page.waitForTimeout(400)
const opened = await page.evaluate(() => window.__opened)
const url = opened[0] ?? ''
const msg = decodeURIComponent(url.split('text=')[1] ?? '')
check('WhatsApp link targets the business number', url.startsWith('https://wa.me/263779629600?text='), url.slice(0, 40))
check('Message includes reference, preset and items', msg.includes(`Reference: ${finalRef}`) && msg.includes('Red & blush romantic') && msg.includes('Garden bouquet') && msg.includes('Portable gas cooker'))
check('Message does not claim a confirmed booking', !/booking (is )?confirmed/i.test(msg) && /Please confirm availability/.test(msg))
check('Message includes a share link', /View my setup: https?:\/\/.*#c=/.test(msg))
check('Status explains the enquiry is not yet sent', (await page.locator('[role="status"]:has-text("Almost there")').count()) === 1)
await page.click('button:has-text("Keep editing")')

// Persistence
await page.goto(`${base}/build-your-experience`, { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)
check('Configuration persists after reload', (await ref()) === finalRef)

// Share link
const share = msg.match(/View my setup: (\S+)/)?.[1]
const fresh = await browser.newContext({ viewport: { width, height } })
const p2 = await fresh.newPage()
await p2.goto(share.replace(/^https?:\/\/[^/]+/, base), { waitUntil: 'networkidle' })
await p2.waitForTimeout(1500)
const sharedRef = (await p2.locator('summary span.font-mono, p.font-mono').first().textContent())?.trim()
check('Share link reproduces the same setup in a new browser', sharedRef === finalRef, sharedRef)
await fresh.close()

// Reset and undo
await page.click('button:has-text("Start basic")')
await page.waitForTimeout(300)
const afterReset = await ref()
await page.click('[aria-live="polite"] button:has-text("Undo")')
await page.waitForTimeout(300)
check('Reset starts a basic setup and Undo restores it', afterReset !== finalRef && (await ref()) === finalRef)

check('No runtime errors in the console', errors.length === 0, errors.slice(0, 3).join(' | '))
} catch (e) {
  await page.screenshot({ path: 'func-fail.png' }).catch(() => {})
  const txt = await page.locator('section[aria-labelledby="step-title"]').innerText().catch(() => '')
  console.log('ERR:', String(e.message).slice(0, 900))
  check('Script completed', false, String(e.message).split(String.fromCharCode(10))[0]) }
await browser.close()
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.detail ? `  (${r.detail})` : ''}`)
console.log(`\n${results.filter((r) => r.ok).length}/${results.length} passed`)
