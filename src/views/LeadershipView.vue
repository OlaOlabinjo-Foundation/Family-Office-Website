<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import ChairmanPortraitGallery from '@/components/leadership/ChairmanPortraitGallery.vue'
import RecognitionSection from '@/components/leadership/RecognitionSection.vue'
import PressSection from '@/components/leadership/PressSection.vue'
import { chairman } from '@/data/approvedContent'
import { pageHeroes } from '@/data/pageHeroes'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)

const biographyParagraphs = chairman.biography.split('\n\n')
</script>

<template>
  <div ref="pageRef">
    <PageHero
      :hero="{
        ...pageHeroes['family-office']!,
        id: 'leadership',
        eyebrow: 'Leadership',
        headline: chairman.fullName,
        title: chairman.title,
        description: chairman.subtitle,
        layout: 'centered',
      }"
    />

    <section class="section-padding bg-ivory">
      <div class="container-wide">
        <div class="grid gap-12 lg:grid-cols-[minmax(280px,360px)_1fr] lg:gap-16">
          <div class="reveal-hidden mx-auto w-full max-w-sm lg:mx-0">
            <ChairmanPortraitGallery
              :caption="`${chairman.fullName} — ${chairman.title}`"
            />
          </div>

          <div class="reveal-hidden">
            <blockquote class="border-l-2 border-gold/40 pl-6">
              <p class="font-serif text-xl italic leading-relaxed text-charcoal md:text-2xl">
                "{{ chairman.quote }}"
              </p>
            </blockquote>

            <div class="prose-chairman mt-10 space-y-5">
              <p
                v-for="(paragraph, index) in biographyParagraphs"
                :key="index"
                class="body-text"
              >
                {{ paragraph }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <RecognitionSection />

    <PressSection />

    <section class="section-padding-compact bg-ivory-dark/30">
      <div class="container-wide text-center">
        <p class="section-label text-gold-muted reveal-hidden">Leadership</p>
        <h2 class="heading-subsection reveal-hidden mt-3 text-charcoal">Chairman's Letter 2026</h2>
        <p class="body-text reveal-hidden mx-auto mt-3 max-w-xl">
          Read the Chairman's founding letter on institutional transition and the Family Office
          vision for 2026 and beyond.
        </p>
        <ButtonLink
          to="/resources/chairman-letter-2026"
          variant="outline"
          class="reveal-hidden mt-6"
        >
          Read the letter
        </ButtonLink>
      </div>
    </section>
  </div>
</template>
