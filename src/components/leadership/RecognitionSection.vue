<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { recognitionCategories } from '@/data/recognition'
</script>

<template>
  <section class="section-padding bg-ivory-dark/30" aria-labelledby="recognition-heading">
    <div class="container-wide">
      <SectionHeading
        heading-id="recognition-heading"
        label="Recognition"
        title="Board Appointments & Credentials"
        description="Curated third-party validation — professional appointments, credentials, and career milestones that underpin institutional credibility."
      />

      <div class="grid gap-8 lg:grid-cols-2">
        <article
          v-for="category in recognitionCategories"
          :key="category.title"
          class="reveal-hidden board-card rounded-sm p-6 md:p-7"
        >
          <h3 class="heading-subsection text-charcoal">{{ category.title }}</h3>
          <ul class="mt-5 space-y-4">
            <li
              v-for="item in category.items"
              :key="item.title"
              class="border-l-2 border-gold/25 pl-4"
            >
              <p class="text-sm font-medium text-charcoal">{{ item.title }}</p>
              <p class="mt-1 text-sm text-stone">{{ item.description }}</p>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
