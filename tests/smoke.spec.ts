import { test, expect } from '@playwright/test'

const coreRoutes = [
  '/',
  '/family-office',
  '/leadership',
  '/governance',
  '/wealth-stewardship',
  '/investment-philosophy',
  '/legacy',
  '/philanthropy',
  '/resources',
  '/insights',
  '/adviser-engagement',
  '/media-kit',
  '/careers',
  '/contact',
  '/search',
  '/privacy',
  '/confidentiality',
]

test.describe('Smoke — core routes', () => {
  for (const path of coreRoutes) {
    test(`loads ${path}`, async ({ page }) => {
      const response = await page.goto(path)
      expect(response?.status()).toBeLessThan(400)
      await expect(page.locator('#main-content')).toBeVisible()
    })
  }
})

test.describe('Smoke — key content', () => {
  test('homepage hero and investment focus', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { name: /Ola Olabinjo/i }).first()).toBeVisible()
    await expect(page.getByText('Institutional Stewardship', { exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Explore the institution' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Strategic Investment Focus' })).toBeVisible()
  })

  test('investment philosophy mandate section', async ({ page }) => {
    await page.goto('/investment-philosophy')
    await expect(page.getByRole('heading', { name: 'Strategic Investment Focus' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Sector Focus' })).toBeVisible()
  })

  test('governance profiles render', async ({ page }) => {
    await page.goto('/governance')
    await expect(page.getByRole('heading', { name: 'Leadership & Governance' })).toBeVisible()
    await expect(
      page.getByLabel('Leadership & Governance').getByRole('heading', {
        name: 'Otunba Olasunkanmi Sakirudeen Olabinjo',
      }),
    ).toBeVisible()
  })

  test('search returns governance results', async ({ page }) => {
    await page.goto('/search?q=governance')
    await expect(page.getByText(/result/i)).toBeVisible()
    await expect(
      page.getByLabel('Search', { exact: true }).getByRole('link', { name: 'Governance', exact: true }),
    ).toBeVisible()
  })

  test('document centre publication', async ({ page }) => {
    await page.goto('/resources/investment-policy-summary')
    await expect(page.getByRole('heading', { name: 'Investment Policy Summary' })).toBeVisible()
  })

  test('contact form validation', async ({ page }) => {
    await page.goto('/contact')
    await page.getByRole('button', { name: /submit enquiry/i }).click()
    await expect(page.getByRole('alert').first()).toBeVisible()
  })

  test('French locale updates navigation', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Français' }).click()
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toContainText('Gouvernance')
    await expect(page.getByRole('contentinfo')).toContainText('Tous droits réservés')
  })
})

test.describe('Smoke — SEO assets', () => {
  test('sitemap and robots', async ({ request }) => {
    const sitemap = await request.get('/sitemap.xml')
    expect(sitemap.ok()).toBeTruthy()
    expect(await sitemap.text()).toContain('olaolabinjo.com')

    const robots = await request.get('/robots.txt')
    expect(robots.ok()).toBeTruthy()
  })

  test('og image available', async ({ request }) => {
    const png = await request.get('/og-image.png')
    const svg = await request.get('/og-image.svg')
    expect(png.ok() || svg.ok()).toBeTruthy()
  })
})
