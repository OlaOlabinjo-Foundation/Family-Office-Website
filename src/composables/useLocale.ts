import { ref, watch } from 'vue'
import { getStoredLocale, setStoredLocale, localeFr, type LocaleCode } from '@/data/localeFr'

const locale = ref<LocaleCode>(getStoredLocale())

watch(locale, (code) => {
  setStoredLocale(code)
})

export function useLocale() {
  function setLocale(code: LocaleCode) {
    locale.value = code
  }

  return {
    locale,
    localeFr,
    setLocale,
    isFrench: () => locale.value === 'fr',
  }
}
