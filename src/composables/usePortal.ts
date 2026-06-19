import { computed } from 'vue'
import { site } from '@/config/site'

/** External Family Office Portal — link only; no embedded portal on this site */
export function usePortal() {
  const portalUrl = computed(() => site.portalUrl)
  const hasPortalLink = computed(() => Boolean(site.portalUrl?.trim()))

  return { portalUrl, hasPortalLink }
}
