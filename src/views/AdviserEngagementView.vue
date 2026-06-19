<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { adviserEngagement } from '@/data/adviserEngagement'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)

const hero = {
  id: 'adviser-engagement',
  eyebrow: 'Engagement',
  headline: 'Professional Counterparties',
  title: 'Adviser & Institutional Engagement',
  description: adviserEngagement.intro,
  layout: 'centered' as const,
}
</script>

<template>
  <div ref="pageRef">
    <PageHero :hero="hero" />

    <section class="section-padding bg-ivory">
      <div class="container-wide">
        <SectionHeading
          heading-id="adviser-audiences-heading"
          label="Counterparties"
          title="Who We Engage"
          description="Structured relationships with professional institutions supporting wealth stewardship, governance, and legacy."
        />

        <div class="grid gap-5 sm:grid-cols-2">
          <article
            v-for="item in adviserEngagement.audiences"
            :key="item.title"
            class="reveal-hidden board-card rounded-sm p-6 md:p-7"
          >
            <h3 class="heading-subsection text-charcoal">{{ item.title }}</h3>
            <p class="body-text mt-3">{{ item.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-padding bg-ivory-dark/30">
      <div class="container-wide grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            heading-id="adviser-process-heading"
            label="Process"
            title="How Engagement Works"
          />
          <ol class="reveal-hidden space-y-4 border-l-2 border-gold/30 pl-5">
            <li
              v-for="(step, index) in adviserEngagement.process"
              :key="step"
              class="body-text text-slate-light"
            >
              <span class="mr-2 font-semibold text-gold-muted">{{ index + 1 }}.</span>
              {{ step }}
            </li>
          </ol>
        </div>

        <div>
          <SectionHeading
            heading-id="adviser-expectations-heading"
            label="Standards"
            title="Engagement Expectations"
          />
          <ul class="reveal-hidden space-y-3">
            <li
              v-for="item in adviserEngagement.expectations"
              :key="item"
              class="flex gap-3 body-text text-slate-light"
            >
              <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section-padding-compact bg-parchment">
      <div class="container-fo max-w-3xl">
        <div class="accent-panel reveal-hidden rounded-sm p-8 text-center md:p-10">
          <p class="section-label reveal-hidden">Next Step</p>
          <h2 class="heading-section reveal-hidden mt-4 text-charcoal">Begin a Professional Dialogue</h2>
          <p class="body-text reveal-hidden mx-auto mt-4 max-w-xl">
            Submit a secure enquiry through our contact form. Select "Adviser Engagement" as your
            enquiry type.
          </p>
          <div class="reveal-hidden mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/contact" variant="primary">Secure Contact</ButtonLink>
            <ButtonLink to="/resources" variant="outline">Document Centre</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
