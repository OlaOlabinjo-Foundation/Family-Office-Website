<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { institutionalDocuments } from '@/data/documents'
import { insightArticles } from '@/data/insights'
</script>

<template>
  <section class="section-padding bg-parchment" aria-labelledby="resources-preview-heading">
    <div class="container-wide">
      <SectionHeading
        heading-id="resources-preview-heading"
        label="Institutional Resources"
        title="Publications & Perspectives"
        description="Investment policy summaries, governance overviews, and cornerstone perspectives for professional advisers and authorised counterparties."
        align="center"
      />

      <div class="grid gap-5 md:grid-cols-2">
        <article class="reveal-hidden board-card flex flex-col rounded-sm p-6 md:p-8">
          <p class="text-xs font-semibold uppercase tracking-[0.15em] text-gold-muted">
            Document Centre
          </p>
          <h3 class="heading-subsection mt-3 text-charcoal">Institutional Publications</h3>
          <p class="body-text mt-3 flex-1">
            {{ institutionalDocuments.length }} public summaries covering investment policy,
            governance architecture, and philanthropic stewardship — available to view or print.
          </p>
          <ButtonLink to="/resources" variant="outline" class="mt-6 self-start">
            View documents
          </ButtonLink>
        </article>

        <article class="reveal-hidden board-card flex flex-col rounded-sm p-6 md:p-8">
          <p class="text-xs font-semibold uppercase tracking-[0.15em] text-gold-muted">
            Insights
          </p>
          <h3 class="heading-subsection mt-3 text-charcoal">Stewardship Perspectives</h3>
          <p class="body-text mt-3 flex-1">
            {{ insightArticles.length }} cornerstone essays on generational stewardship, governance
            discipline, and legacy beyond balance sheets.
          </p>
          <ButtonLink to="/insights" variant="outline" class="mt-6 self-start">
            Read insights
          </ButtonLink>
        </article>
      </div>
    </div>
  </section>
</template>
