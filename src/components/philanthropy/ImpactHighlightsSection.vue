<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { foundationImpactHighlights } from '@/data/foundationImpactStory'
</script>

<template>
  <section class="section-padding bg-ivory" aria-labelledby="impact-highlights-heading">
    <div class="container-wide">
      <SectionHeading
        heading-id="impact-highlights-heading"
        label="Impact"
        title="Foundation Impact Highlights"
        :description="foundationImpactHighlights.intro"
      />

      <div class="grid gap-5 sm:grid-cols-2">
        <article
          v-for="pillar in foundationImpactHighlights.pillars"
          :key="pillar.title"
          class="reveal-hidden board-card rounded-sm p-6 md:p-7"
        >
          <p class="text-xs font-semibold uppercase tracking-[0.12em] text-gold-muted">
            {{ pillar.metric }}
          </p>
          <h3 class="heading-subsection mt-3 text-charcoal">{{ pillar.title }}</h3>
          <p class="body-text mt-3">{{ pillar.description }}</p>
        </article>
      </div>

      <p class="reveal-hidden body-text mx-auto mt-10 max-w-3xl text-center">
        {{ foundationImpactHighlights.commitment }}
      </p>

      <div class="reveal-hidden mt-8 flex flex-wrap justify-center gap-4">
        <ButtonLink to="/resources/foundation-impact-summary" variant="outline">
          Impact Summary
        </ButtonLink>
        <ButtonLink to="/insights/structured-philanthropy-measurable-impact" variant="ghost">
          Read impact perspective →
        </ButtonLink>
      </div>
    </div>
  </section>
</template>
