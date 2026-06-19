<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { getInsightBySlug, insightArticles } from '@/data/insights'
import { brand } from '@/data/content'
import { useScrollReveal } from '@/composables/useMotion'

const route = useRoute()
const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)

const slug = computed(() => route.params.slug as string)
const article = computed(() => getInsightBySlug(slug.value))

const related = computed(() =>
  insightArticles.filter((a) => a.slug !== slug.value).slice(0, 2),
)
</script>

<template>
  <div ref="pageRef">
    <article v-if="article">
      <header class="heritage-pattern section-padding border-b border-border bg-charcoal pt-28 text-ivory lg:pt-32">
        <div class="container-fo max-w-3xl">
          <p class="section-label text-gold-light/80">{{ article.category }}</p>
          <h1 class="heading-display mt-4">{{ article.title }}</h1>
          <p class="mt-4 font-serif text-xl italic text-gold-light/90">{{ article.subtitle }}</p>
          <p class="mt-6 text-sm text-ivory/60">
            {{ brand.name }} · {{ article.published }} · {{ article.readMinutes }} min read
          </p>
        </div>
      </header>

      <div class="section-padding bg-ivory">
        <div class="container-fo max-w-3xl">
          <p class="reveal-hidden body-large text-charcoal">{{ article.excerpt }}</p>
          <div class="gold-line reveal-hidden mx-auto my-10 max-w-xs" />

          <p
            v-for="(paragraph, index) in article.body"
            :key="index"
            class="reveal-hidden body-text mb-6 last:mb-0"
          >
            {{ paragraph }}
          </p>

          <div class="reveal-hidden mt-12 flex flex-wrap gap-4 border-t border-border pt-8">
            <ButtonLink to="/insights" variant="outline">← All insights</ButtonLink>
            <ButtonLink to="/resources" variant="ghost">Document Centre</ButtonLink>
          </div>
        </div>
      </div>

      <section v-if="related.length" class="section-padding bg-ivory-dark/30">
        <div class="container-fo max-w-3xl">
          <h2 class="heading-subsection text-charcoal">Related perspectives</h2>
          <ul class="mt-6 space-y-4">
            <li v-for="item in related" :key="item.slug">
              <ButtonLink :to="`/insights/${item.slug}`" variant="ghost">
                {{ item.title }} →
              </ButtonLink>
            </li>
          </ul>
        </div>
      </section>
    </article>

    <div v-else class="container-fo section-padding pt-32 text-center">
      <h1 class="heading-section text-charcoal">Article not found</h1>
      <ButtonLink to="/insights" variant="primary" class="mt-6">Return to Insights</ButtonLink>
    </div>
  </div>
</template>
