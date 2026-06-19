<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import PillarCard from '@/components/ui/PillarCard.vue'
import { legacyContent, legacyItems } from '@/data/content'
import { pageHeroes } from '@/data/pageHeroes'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)
</script>

<template>
  <div ref="pageRef">
    <PageHero :hero="pageHeroes.legacy!" />

    <section class="section-padding bg-ivory">
      <div class="container-wide">
        <div class="grid gap-12 lg:grid-cols-2">
          <SectionHeading
            label="Framework"
            title="Ensuring Continuity"
            description="Structured pathways for leadership, values, and family unity across generations."
          />
          <div class="grid gap-4">
            <article
              v-for="(item, index) in legacyItems"
              :key="item.title"
              class="reveal-hidden board-card rounded-sm p-6"
            >
              <span class="section-label text-stone">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
              <h3 class="heading-subsection mt-2 text-charcoal">{{ item.title }}</h3>
              <p class="body-text mt-2">{{ item.description }}</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding bg-ivory-dark/30">
      <div class="container-wide">
        <SectionHeading label="Programmes" title="Legacy Domains" />

        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <PillarCard
            v-for="(item, index) in legacyContent.items"
            :key="item.title"
            :title="item.title"
            :description="item.description"
            :index="index"
            class="reveal-hidden"
          />
        </div>
      </div>
    </section>
  </div>
</template>
