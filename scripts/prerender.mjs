#!/usr/bin/env node
/**
 * Lightweight prerender — snapshots key routes after build.
 * Run: npm run build:static
 * Requires dist/ from vite build.
 */
import { mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { preview } from 'vite'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const port = 4173
const base = `http://127.0.0.1:${port}`

const routes = [
  '/',
  '/family-office',
  '/leadership',
  '/governance',
  '/wealth-stewardship',
  '/investment-philosophy',
  '/philanthropy',
  '/contact',
  '/resources',
  '/insights',
  '/adviser-engagement',
]

if (!existsSync(resolve(dist, 'index.html'))) {
  console.error('Run npm run build first.')
  process.exit(1)
}

function routeToFile(route) {
  if (route === '/') return resolve(dist, 'index.html')
  const dir = resolve(dist, route.slice(1))
  mkdirSync(dir, { recursive: true })
  return resolve(dir, 'index.html')
}

const server = await preview({
  root,
  preview: { port, strictPort: true, host: '127.0.0.1' },
})

await new Promise((r) => setTimeout(r, 800))

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage()

let failed = 0
for (const route of routes) {
  const url = `${base}${route}`
  process.stdout.write(`Prerendering ${route} … `)
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45_000 })
    await page.waitForTimeout(600)
    writeFileSync(routeToFile(route), await page.content(), 'utf8')
    console.log('ok')
  } catch (error) {
    failed += 1
    console.log('skipped')
    console.error(`  ${error.message}`)
  }
}

await browser.close()
await new Promise((resolveClose, rejectClose) => {
  server.httpServer?.close((err) => (err ? rejectClose(err) : resolveClose()))
})

console.log(`\nPrerendered ${routes.length - failed}/${routes.length} routes into dist/`)
process.exit(failed > 0 ? 1 : 0)
