<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { institutionalDocuments } from '@/data/documents'

const categoryColors: Record<string, string> = {
  Investment: 'text-gold-muted',
  Governance: 'text-forest',
  Philanthropy: 'text-charcoal',
}
</script>

<template>
  <div>
    <SectionHeading
      heading-id="documents-heading"
      label="Publications"
      title="Document Centre"
      description="Institutional summaries available for professional advisers, counterparties, and authorised recipients."
    />

    <div class="grid gap-5 md:grid-cols-3">
      <article
        v-for="doc in institutionalDocuments"
        :key="doc.id"
        class="reveal-hidden board-card flex flex-col rounded-sm p-6 md:p-7"
      >
        <p
          class="text-xs font-semibold uppercase tracking-[0.15em]"
          :class="categoryColors[doc.category]"
        >
          {{ doc.category }}
        </p>
        <h3 class="heading-subsection mt-3 text-charcoal">{{ doc.title }}</h3>
        <p class="body-text mt-3 flex-1">{{ doc.description }}</p>
        <p class="mt-4 text-xs text-stone">
          Updated {{ doc.updated }}
          <span v-if="doc.pages"> · {{ doc.pages }} pages</span>
        </p>
        <RouterLink
          :to="doc.path"
          class="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-muted transition-colors hover:text-charcoal"
        >
          View document →
        </RouterLink>
      </article>
    </div>
  </div>
</template>
