<script setup lang="ts">
import FramedImage from '@/components/ui/FramedImage.vue'
import type { PageHeroContent, PageHeroHighlight } from '@/data/pageHeroes'

withDefaults(
  defineProps<{
    hero: PageHeroContent
    /** Shorter hero for inner pages — homepage uses HeroSection instead */
    compact?: boolean
  }>(),
  { compact: true },
)

function normalizeHighlight(item: string | PageHeroHighlight): PageHeroHighlight {
  return typeof item === 'string' ? { label: item } : item
}
</script>

<template>
  <section class="relative overflow-hidden" :aria-labelledby="`hero-${hero.id}`">
    <div
      class="section-padding pt-28 lg:pt-32"
      :class="[
        compact ? 'heritage-pattern-compact pb-10 lg:pb-12' : 'heritage-pattern pb-12 lg:pb-16',
      ]"
    >
      <div class="container-wide">
        <div
          class="gap-12 lg:gap-16"
          :class="
            hero.layout === 'split' && hero.image
              ? 'grid items-center lg:grid-cols-[1fr_minmax(320px,480px)]'
              : 'mx-auto max-w-3xl text-center'
          "
        >
          <div :class="hero.layout === 'split' ? '' : 'mx-auto'">
            <p class="section-label text-gold-light/90 reveal-hidden">{{ hero.eyebrow }}</p>

            <p
              class="reveal-hidden mt-4 font-serif text-xl italic text-gold-light/95 md:text-2xl"
              :class="hero.layout === 'split' ? '' : 'mx-auto max-w-xl'"
            >
              {{ hero.headline }}
            </p>

            <h1
              :id="`hero-${hero.id}`"
              class="heading-display reveal-hidden mt-5 text-ivory"
              :class="compact ? 'text-[clamp(2rem,4vw,3.25rem)]' : ''"
            >
              {{ hero.title }}
            </h1>

            <p
              class="body-large reveal-hidden mt-6 text-ivory/80"
              :class="hero.layout === 'split' ? 'max-w-xl' : 'mx-auto'"
            >
              {{ hero.description }}
            </p>

            <p
              v-if="hero.supportingText"
              class="reveal-hidden mt-5 text-sm leading-relaxed text-ivory/75"
              :class="hero.layout === 'split' ? 'max-w-xl' : 'mx-auto max-w-2xl'"
            >
              {{ hero.supportingText }}
            </p>

            <ul
              v-if="hero.highlights?.length"
              class="reveal-hidden mt-8 flex flex-wrap gap-3"
              :class="hero.layout === 'split' ? '' : 'justify-center'"
            >
              <li v-for="item in hero.highlights" :key="normalizeHighlight(item).label">
                <a
                  v-if="normalizeHighlight(item).href"
                  :href="normalizeHighlight(item).href"
                  class="inline-block rounded-full border border-ivory/20 bg-ivory/8 px-4 py-1.5 text-xs uppercase tracking-[0.12em] text-ivory/80 transition-colors hover:border-gold-light/50 hover:bg-ivory/15 hover:text-ivory"
                >
                  {{ normalizeHighlight(item).label }}
                </a>
                <span
                  v-else
                  class="inline-block rounded-full border border-ivory/20 bg-ivory/8 px-4 py-1.5 text-xs uppercase tracking-[0.12em] text-ivory/80"
                >
                  {{ normalizeHighlight(item).label }}
                </span>
              </li>
            </ul>
          </div>

          <div v-if="hero.layout === 'split' && hero.image" class="reveal-hidden">
            <FramedImage
              :src="hero.image"
              :alt="hero.imageAlt ?? hero.title"
              :aspect="hero.imageAspect ?? 'landscape'"
              :caption="hero.imageCaption"
              priority
            />
          </div>
        </div>
      </div>
    </div>

    <div
      class="pointer-events-none absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-ivory to-transparent"
      aria-hidden="true"
    />
  </section>
</template>
