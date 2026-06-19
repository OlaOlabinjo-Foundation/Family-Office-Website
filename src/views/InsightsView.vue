<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { insightArticles } from '@/data/insights'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)

const hero = {
  id: 'insights',
  eyebrow: 'Perspectives',
  headline: 'Institutional Thought',
  title: 'Insights',
  description:
    'Cornerstone perspectives on wealth stewardship, governance excellence, and generational legacy.',
  layout: 'centered' as const,
}
</script>

<template>
  <div ref="pageRef">
    <PageHero :hero="hero" />

    <section class="section-padding bg-ivory">
      <div class="container-wide">
        <div class="grid gap-8 lg:grid-cols-3">
          <article
            v-for="article in insightArticles"
            :key="article.slug"
            class="reveal-hidden board-card flex flex-col rounded-sm p-6 md:p-8 lg:col-span-1"
          >
            <p class="text-xs font-semibold uppercase tracking-[0.15em] text-gold-muted">
              {{ article.category }}
            </p>
            <h2 class="heading-subsection mt-3 text-charcoal">{{ article.title }}</h2>
            <p class="mt-2 font-serif text-base italic text-stone">{{ article.subtitle }}</p>
            <p class="body-text mt-4 flex-1">{{ article.excerpt }}</p>
            <p class="mt-4 text-xs text-stone">
              {{ article.published }} · {{ article.readMinutes }} min read
            </p>
            <ButtonLink :to="`/insights/${article.slug}`" variant="outline" class="mt-6 self-start">
              Read full article
            </ButtonLink>
          </article>
        </div>

        <div class="reveal-hidden mt-12 flex flex-wrap justify-center gap-6">
          <ButtonLink to="/resources" variant="ghost">Document Centre →</ButtonLink>
          <a
            href="/insights.rss.xml"
            class="text-sm text-stone transition-colors hover:text-charcoal"
          >
            RSS Feed →
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
