import { onMounted } from 'vue'
import { site } from '@/config/site'

export function useAnalytics() {
  onMounted(() => {
    if (!site.plausibleDomain || document.getElementById('plausible-script')) return

    const script = document.createElement('script')
    script.id = 'plausible-script'
    script.defer = true
    script.dataset.domain = site.plausibleDomain
    script.src = site.plausibleScript
    document.head.appendChild(script)
  })
}

/** Fire a custom Plausible event when analytics is enabled */
export function trackEvent(name: string, props?: Record<string, string>) {
  if (!site.plausibleDomain) return
  const plausible = (window as Window & { plausible?: (...args: unknown[]) => void }).plausible
  if (typeof plausible === 'function') {
    plausible(name, props ? { props } : undefined)
  }
}
