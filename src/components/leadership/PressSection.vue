<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { pressMentions } from '@/data/pressMentions'
</script>

<template>
  <section class="section-padding bg-ivory-dark/30" aria-labelledby="press-heading">
    <div class="container-wide">
      <SectionHeading
        heading-id="press-heading"
        label="Recognition"
        title="Press & Public Recognition"
        description="Curated milestones and third-party validation — discreet presentation without portfolio or performance disclosure."
      />

      <div class="grid gap-5 md:grid-cols-2">
        <article
          v-for="item in pressMentions"
          :key="item.title"
          class="reveal-hidden board-card rounded-sm p-6 md:p-7"
        >
          <p class="text-xs font-semibold uppercase tracking-[0.12em] text-gold-muted">
            {{ item.category }} · {{ item.year }}
          </p>
          <h3 class="heading-subsection mt-3 text-charcoal">{{ item.title }}</h3>
          <p class="mt-1 text-sm font-medium text-stone">{{ item.source }}</p>
          <p class="body-text mt-3">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
