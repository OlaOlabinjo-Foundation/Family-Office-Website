<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import BrandMark from '@/components/brand/BrandMark.vue'
import { mediaKit } from '@/data/mediaKit'
import { site } from '@/config/site'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)

function copyBoilerplate() {
  void navigator.clipboard.writeText(mediaKit.boilerplate)
}

const hero = {
  id: 'media-kit',
  eyebrow: 'Resources',
  headline: 'Brand & Press',
  title: 'Media Kit',
  description: mediaKit.intro,
  layout: 'centered' as const,
}
</script>

<template>
  <div ref="pageRef">
    <PageHero :hero="hero" />

    <section class="section-padding bg-ivory">
      <div class="container-fo max-w-3xl">
        <SectionHeading
          heading-id="boilerplate-heading"
          label="Institutional Copy"
          title="Boilerplate"
        />
        <p class="reveal-hidden body-text">{{ mediaKit.boilerplate }}</p>
        <button
          type="button"
          class="reveal-hidden mt-4 text-xs font-semibold uppercase tracking-[0.15em] text-gold-muted transition-colors hover:text-charcoal"
          @click="copyBoilerplate"
        >
          Copy to clipboard
        </button>
      </div>
    </section>

    <section class="section-padding bg-ivory-dark/30">
      <div class="container-wide">
        <SectionHeading
          heading-id="assets-heading"
          label="Downloads"
          title="Brand Assets"
          description="Official logo variants for authorised use. Right-click to save or open in a new tab."
        />

        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="asset in mediaKit.assets"
            :key="asset.path"
            class="reveal-hidden board-card flex flex-col rounded-sm p-6"
          >
            <div
              class="flex h-28 items-center justify-center rounded-sm bg-charcoal/5 p-4"
              :class="asset.path.includes('dark') || asset.path.includes('formal') ? 'bg-charcoal' : ''"
            >
              <BrandMark
                v-if="asset.path.includes('horizontal-light')"
                variant="horizontal-light"
              />
              <img
                v-else
                :src="asset.path"
                :alt="asset.name"
                class="max-h-16 max-w-full object-contain"
                loading="lazy"
              />
            </div>
            <p class="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-gold-muted">
              {{ asset.format }}
            </p>
            <h3 class="heading-subsection mt-2 text-charcoal">{{ asset.name }}</h3>
            <p class="body-text mt-2 flex-1">{{ asset.description }}</p>
            <a
              :href="asset.path"
              download
              class="mt-4 text-xs font-semibold uppercase tracking-[0.15em] text-charcoal underline-offset-4 hover:underline"
            >
              Download →
            </a>
          </article>
        </div>
      </div>
    </section>

    <section class="section-padding bg-ivory">
      <div class="container-wide grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            heading-id="usage-heading"
            label="Guidelines"
            title="Usage Standards"
          />
          <ul class="reveal-hidden space-y-3">
            <li
              v-for="guideline in mediaKit.usageGuidelines"
              :key="guideline"
              class="flex gap-3 body-text text-slate-light"
            >
              <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
              {{ guideline }}
            </li>
          </ul>
        </div>

        <div>
          <SectionHeading
            heading-id="media-contact-heading"
            label="Enquiries"
            title="Media Contact"
          />
          <p class="reveal-hidden body-text">{{ mediaKit.mediaContact.note }}</p>
          <p class="reveal-hidden mt-4">
            <a
              :href="`mailto:${mediaKit.mediaContact.email}`"
              class="text-sm font-medium text-charcoal underline-offset-2 hover:underline"
            >
              {{ mediaKit.mediaContact.email }}
            </a>
          </p>
          <div class="reveal-hidden mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/contact" variant="primary">Secure Contact</ButtonLink>
            <ButtonLink :to="site.foundationUrl" variant="outline" external>
              Foundation Website
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
