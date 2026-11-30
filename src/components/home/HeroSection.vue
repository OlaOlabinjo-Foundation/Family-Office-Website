<script setup lang="ts">
import { computed, ref } from 'vue'
import { brand } from '@/data/content'
import { culturalIdentity } from '@/data/culturalIdentity'
import { useI18n } from '@/composables/useI18n'
import { assets } from '@/config/assets'
import { useHeroAnimation } from '@/composables/useMotion'
import ButtonLink from '@/components/ui/ButtonLink.vue'

const heroRef = ref<HTMLElement | null>(null)
useHeroAnimation(heroRef)

const { locale, tNow } = useI18n()
const heroLabel = computed(() =>
  locale.value === 'fr'
    ? tNow('hero.established', 'Est. 2026 — A Single Family Office')
    : `Est. ${brand.established} — A Single Family Office`,
)
const heroTagline = computed(() =>
  locale.value === 'fr' ? tNow('hero.tagline', brand.tagline) : brand.tagline,
)
const heroMotto = computed(() =>
  locale.value === 'fr'
    ? 'Honorer Dieu. Servir l\'humanité. Préserver l\'héritage.'
    : brand.motto,
)
</script>

<template>
  <section
    ref="heroRef"
    class="heritage-pattern hero-grain relative flex min-h-[90vh] items-center justify-center overflow-hidden md:min-h-screen"
    aria-label="Hero"
  >
    <div
      class="pointer-events-none absolute inset-0 opacity-[0.03]"
      aria-hidden="true"
      style="
        background-image: url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23B8A06A&quot; fill-opacity=&quot;1&quot;%3E%3Cpath d=&quot;M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');
      "
    />

    <div
      class="pointer-events-none absolute -right-1/4 top-1/4 h-[600px] w-[600px] rounded-full bg-forest/10 blur-3xl"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -left-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-gold/5 blur-3xl"
      aria-hidden="true"
    />

    <div
      data-hero="watermark"
      class="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <img
        :src="assets.logoIcon"
        alt=""
        class="hero-watermark h-auto w-[min(72vw,520px)] max-w-none opacity-[0.09] md:w-[min(58vw,560px)] md:opacity-[0.11]"
        decoding="async"
      />
    </div>

    <div class="container-fo relative z-10 pt-28 text-center md:pt-32">
      <p data-hero="label" class="section-label text-gold-light/90">
        {{ heroLabel }}
      </p>

      <h1 data-hero="title" class="heading-display mx-auto mt-6 max-w-4xl text-ivory">
        <span class="block">Ola Olabinjo</span>
        <span
          class="mt-3 block font-sans text-sm font-medium uppercase tracking-[0.32em] text-gold-light md:text-base"
        >
          {{ tNow('hero.familyOffice', 'Family Office') }}
        </span>
      </h1>

      <p data-hero="subtitle" class="body-large mx-auto mt-8 max-w-2xl text-ivory/80">
        {{ heroTagline }}
      </p>

      <p
        data-hero="differentiation"
        class="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ivory/75 md:text-base"
      >
        {{ culturalIdentity.differentiation }}
      </p>

      <div
        data-hero="line"
        class="gold-line mx-auto mt-10"
        style="background: linear-gradient(90deg, transparent, var(--color-gold-light), transparent)"
      />

      <p data-hero="motto" class="mx-auto mt-8 max-w-xl font-serif text-lg italic text-ivory/75">
        {{ heroMotto }}
      </p>

      <p
        v-if="culturalIdentity.yorubaMotto"
        data-hero="motto-yoruba"
        class="mx-auto mt-3 max-w-xl font-serif text-base italic text-ivory/45"
        :lang="'yo'"
      >
        <span class="not-italic font-sans text-xs uppercase tracking-[0.2em] text-gold-light/60">
          {{ culturalIdentity.yorubaMottoLabel }} —
        </span>
        {{ culturalIdentity.yorubaMotto }}
      </p>

      <div
        data-hero="actions"
        class="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <ButtonLink to="/family-office" variant="primary">
          {{ tNow('hero.ctaFamilyOffice', 'The Family Office') }}
        </ButtonLink>
        <ButtonLink
          to="/contact"
          variant="outline"
          class="!border-ivory/30 !text-ivory hover:!border-gold-light hover:!text-gold-light"
        >
          {{ tNow('hero.ctaContact', 'Contact') }}
        </ButtonLink>
      </div>

      <div data-hero="scroll" class="mt-14 flex flex-col items-center gap-3">
        <p class="text-xs uppercase tracking-[0.25em] text-ivory/50">
          {{ tNow('hero.scroll', 'Scroll to explore') }}
        </p>
        <span
          class="hero-scroll-cue flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/50"
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
          >
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </span>
      </div>
    </div>

    <div
      class="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-ivory to-transparent"
      aria-hidden="true"
    />
  </section>
</template>
