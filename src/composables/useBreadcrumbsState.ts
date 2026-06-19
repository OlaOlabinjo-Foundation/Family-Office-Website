import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { buildBreadcrumbs } from '@/composables/useBreadcrumbs'

export function useBreadcrumbs() {
  const route = useRoute()
  const items = computed(() => buildBreadcrumbs(route))
  const showBreadcrumbs = computed(() => items.value.length > 1)
  return { items, showBreadcrumbs }
}
