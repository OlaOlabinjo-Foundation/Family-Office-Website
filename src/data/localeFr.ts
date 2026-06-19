/** French micro-locale — key institutional phrases (not full site translation) */
export const localeFr = {
  code: 'fr',
  label: 'Français',
  tagline:
    'Un family office dédié à la préservation du patrimoine, l\'excellence en gouvernance et l\'héritage intergénérationnel.',
  motto: 'Honorer Dieu. Servir l\'humanité. Préserver l\'héritage.',
  heroEstablished: 'Fondé en 2026 — Family office privé',
  contactCta: 'Contact sécurisé',
}

export const localeEn = {
  code: 'en',
  label: 'English',
}

export type LocaleCode = 'en' | 'fr'

const STORAGE_KEY = 'oofo-locale'

export function getStoredLocale(): LocaleCode {
  if (typeof localStorage === 'undefined') return 'en'
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored === 'fr' ? 'fr' : 'en'
}

export function setStoredLocale(code: LocaleCode): void {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(STORAGE_KEY, code)
  document.documentElement.lang = code === 'fr' ? 'fr' : 'en'
}
