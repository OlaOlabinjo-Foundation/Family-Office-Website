import { computed } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { translate, navPathKeys, footerPathKeys } from '@/i18n/messages'

export function useI18n() {
  const { locale, setLocale } = useLocale()

  const t = (key: string, fallback = '') =>
    computed(() => translate(locale.value, key, fallback))

  function tNow(key: string, fallback = '') {
    return translate(locale.value, key, fallback)
  }

  function navLabel(path: string, englishLabel: string) {
    const key = navPathKeys[path as keyof typeof navPathKeys]
    return key ? tNow(`nav.${key}`, englishLabel) : englishLabel
  }

  function footerLabel(path: string, englishLabel: string) {
    const key = footerPathKeys[path as keyof typeof footerPathKeys]
    return key ? tNow(`footer.${key}`, englishLabel) : englishLabel
  }

  return {
    locale,
    setLocale,
    t,
    tNow,
    navLabel,
    footerLabel,
  }
}
