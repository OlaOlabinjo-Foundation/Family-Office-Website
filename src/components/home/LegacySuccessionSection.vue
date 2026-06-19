<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { legacyItems } from '@/data/content'
</script>

<template>
  <section class="section-padding bg-parchment" aria-labelledby="legacy-succession-heading">
    <div class="container-wide">
      <div class="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            heading-id="legacy-succession-heading"
            label="Continuity"
            title="Legacy & Succession"
            description="Frameworks ensuring family values, leadership, and purpose endure across generations."
          />
          <ButtonLink to="/legacy" variant="outline" class="reveal-hidden mt-4">
            Explore Legacy & Continuity
          </ButtonLink>
        </div>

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
</template>
