<script setup lang="ts">
import { boardCommittees } from '@/data/approvedContent'
</script>

<template>
  <section class="section-padding bg-parchment" aria-labelledby="committees-heading">
    <div class="container-wide">
      <div class="reveal-hidden mb-12 max-w-2xl">
        <p class="section-label">Committees</p>
        <div class="gold-line mt-4" />
        <h2 id="committees-heading" class="heading-section mt-6 text-charcoal">
          Board Committees
        </h2>
        <p class="body-text mt-4">
          The Board of Trustees establishes committees to support effective governance,
          stewardship, investment oversight, succession planning, and philanthropic impact.
        </p>
      </div>

      <div class="grid gap-6 lg:grid-cols-2">
        <article
          v-for="committee in boardCommittees"
          :key="committee.name"
          class="reveal-hidden board-card rounded-sm p-6 md:p-8"
        >
          <h3 class="heading-subsection text-charcoal">{{ committee.name }}</h3>
          <div class="mt-4">
            <p class="text-xs font-semibold uppercase tracking-wider text-stone">
              {{ committee.leadTitle ? 'Executive Lead' : 'Committee Lead' }}
            </p>
            <p class="mt-1 font-medium text-charcoal">{{ committee.lead }}</p>
            <p v-if="committee.leadTitle" class="text-sm italic text-stone">
              {{ committee.leadTitle }}
            </p>
          </div>
          <p class="body-text mt-5">{{ committee.purpose }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
