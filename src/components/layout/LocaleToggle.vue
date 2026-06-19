<script setup lang="ts">
import { localeEn, localeFr, type LocaleCode } from '@/data/localeFr'
import { useLocale } from '@/composables/useLocale'

defineProps<{
  inverted?: boolean
}>()

const { locale, setLocale } = useLocale()

function select(code: LocaleCode) {
  setLocale(code)
}
</script>

<template>
  <div
    class="flex items-center gap-1 text-[0.6875rem] font-semibold uppercase tracking-[0.15em]"
    role="group"
    aria-label="Language preference"
  >
    <button
      type="button"
      class="rounded px-2 py-1 transition-colors"
      :class="
        locale === 'en'
          ? inverted
            ? 'bg-ivory/15 text-ivory'
            : 'bg-gold/20 text-charcoal'
          : inverted
            ? 'text-ivory/60 hover:text-ivory'
            : 'text-stone hover:text-charcoal'
      "
      :aria-pressed="locale === 'en'"
      @click="select('en')"
    >
      {{ localeEn.label }}
    </button>
    <span class="opacity-40" :class="inverted ? 'text-ivory' : 'text-stone'" aria-hidden="true">|</span>
    <button
      type="button"
      class="rounded px-2 py-1 transition-colors"
      :class="
        locale === 'fr'
          ? inverted
            ? 'bg-ivory/15 text-ivory'
            : 'bg-gold/20 text-charcoal'
          : inverted
            ? 'text-ivory/60 hover:text-ivory'
            : 'text-stone hover:text-charcoal'
      "
      :aria-pressed="locale === 'fr'"
      @click="select('fr')"
    >
      {{ localeFr.label }}
    </button>
  </div>
</template>
