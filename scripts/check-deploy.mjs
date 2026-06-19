#!/usr/bin/env node
/**
 * Pre-deploy checklist — run with: npm run check:deploy
 * Reads .env if present; otherwise checks process environment.
 */

import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const envPath = resolve(root, '.env')

function loadEnvFile() {
  if (!existsSync(envPath)) return {}
  const vars = {}
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    vars[trimmed.slice(0, eq)] = trimmed.slice(eq + 1).trim()
  }
  return vars
}

function get(key, fileEnv) {
  return process.env[key] || fileEnv[key] || ''
}

const fileEnv = loadEnvFile()
const siteUrl = get('VITE_SITE_URL', fileEnv)
const formspree = get('VITE_FORMSPREE_FORM_ID', fileEnv)
const endpoint = get('VITE_CONTACT_ENDPOINT', fileEnv)
const contactEmail = get('VITE_CONTACT_EMAIL', fileEnv) || 'enquiries@olaolabinjo.com'
const portalUrl = get('VITE_PORTAL_URL', fileEnv)
const plausible = get('VITE_PLAUSIBLE_DOMAIN', fileEnv)

const warnings = []
const errors = []
const ok = []

const gsc = get('VITE_GSC_VERIFICATION', fileEnv)

if (siteUrl && siteUrl.startsWith('https://')) {
  ok.push(`Site URL: ${siteUrl}`)
} else {
  warnings.push('VITE_SITE_URL is missing or not HTTPS — canonical URLs and OG tags may be incorrect.')
}

if (formspree || endpoint) {
  ok.push(formspree ? 'Contact form: Formspree configured' : 'Contact form: custom endpoint configured')
} else {
  warnings.push(
    `No VITE_FORMSPREE_FORM_ID or VITE_CONTACT_ENDPOINT — form will use FormSubmit fallback to ${contactEmail}. Activate on first submit.`,
  )
}

if (portalUrl) {
  ok.push(`Portal URL: ${portalUrl}`)
} else {
  warnings.push('VITE_PORTAL_URL not set — portal link hidden until configured.')
}

if (plausible) {
  ok.push(`Analytics: Plausible (${plausible})`)
} else {
  warnings.push('VITE_PLAUSIBLE_DOMAIN not set — analytics disabled.')
}

if (gsc) {
  ok.push('Google Search Console verification tag configured')
} else {
  warnings.push('VITE_GSC_VERIFICATION not set — add after creating Search Console property.')
}

if (existsSync(resolve(root, 'public/og-image.png'))) {
  ok.push('OG image PNG present (1200×630)')
} else {
  warnings.push('public/og-image.png missing — run npm run generate:og')
}

if (!existsSync(resolve(root, 'dist/index.html'))) {
  warnings.push('dist/ not found — run npm run build before deploying.')
}

console.log('\n  OOFO Deploy Readiness Check\n')

for (const item of ok) console.log(`  ✓  ${item}`)
for (const item of warnings) console.log(`  ⚠  ${item}`)
for (const item of errors) console.log(`  ✗  ${item}`)

console.log('\n  Manual checklist:')
console.log('  • Connect repo to Vercel or Netlify; set env vars from .env.production.example')
console.log('  • Add custom domain olaolabinjo.com (SSL automatic)')
console.log('  • Test contact form submission in production')
console.log('  • Submit https://olaolabinjo.com/sitemap.xml in Google Search Console')
console.log('  • Replace /public/images/profiles/*.svg with professional headshots when ready')
console.log('  • Add chairman portrait to /public/images/chairman-portrait.png\n')

process.exit(errors.length > 0 ? 1 : 0)
