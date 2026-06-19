<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import DocumentsSection from '@/components/resources/DocumentsSection.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { insightArticles } from '@/data/insights'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)

const hero = {
  id: 'resources',
  eyebrow: 'Resources',
  headline: 'Institutional Publications',
  title: 'Document Centre',
  description:
    'Public summaries of investment policy, governance architecture, and philanthropic stewardship — for professional advisers and authorised counterparties.',
  layout: 'centered' as const,
}
</script>

<template>
  <div ref="pageRef">
    <PageHero :hero="hero" />

    <section class="section-padding bg-ivory" aria-labelledby="documents-heading">
      <div class="container-wide">
        <DocumentsSection />
      </div>
    </section>

    <section class="section-padding bg-ivory-dark/30" aria-labelledby="insights-preview-heading">
      <div class="container-wide">
        <div class="reveal-hidden mb-12 max-w-2xl">
          <p class="section-label">Perspectives</p>
          <div class="gold-line mt-4" />
          <h2 id="insights-preview-heading" class="heading-section mt-6 text-charcoal">
            Insights
          </h2>
          <p class="body-text mt-4">
            Cornerstone perspectives on stewardship, governance, and legacy from the Family Office.
          </p>
        </div>

        <div class="grid gap-5 md:grid-cols-3">
          <article
            v-for="article in insightArticles"
            :key="article.slug"
            class="reveal-hidden board-card flex flex-col rounded-sm p-6 md:p-7"
          >
            <p class="text-xs font-semibold uppercase tracking-[0.15em] text-gold-muted">
              {{ article.category }}
            </p>
            <h3 class="heading-subsection mt-3 text-charcoal">{{ article.title }}</h3>
            <p class="body-text mt-3 flex-1">{{ article.excerpt }}</p>
            <p class="mt-4 text-xs text-stone">
              {{ article.published }} · {{ article.readMinutes }} min read
            </p>
            <ButtonLink :to="`/insights/${article.slug}`" variant="ghost" class="mt-5 self-start">
              Read article →
            </ButtonLink>
          </article>
        </div>

        <div class="reveal-hidden mt-10 text-center">
          <ButtonLink to="/insights" variant="outline">View all insights</ButtonLink>
        </div>
      </div>
    </section>
  </div>
</template>
