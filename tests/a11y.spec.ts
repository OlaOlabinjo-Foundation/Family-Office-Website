import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const a11yRoutes = ['/', '/governance', '/investment-philosophy', '/contact', '/philanthropy']

for (const path of a11yRoutes) {
  test(`a11y — ${path} has no critical violations`, async ({ page }) => {
    await page.goto(path)
    await page.waitForLoadState('networkidle')

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .disableRules(['color-contrast'])
      .analyze()

    const critical = results.violations.filter((v) => v.impact === 'critical')
    expect(critical, formatViolations(critical)).toEqual([])
  })
}

function formatViolations(violations: { id: string; description: string; nodes: unknown[] }[]) {
  if (!violations.length) return ''
  return violations.map((v) => `${v.id}: ${v.description} (${v.nodes.length} nodes)`).join('\n')
}
