<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { careersContent } from '@/data/careers'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)

const hero = {
  id: 'careers',
  eyebrow: 'People',
  headline: 'Institutional Excellence',
  title: 'Careers',
  description: careersContent.intro,
  layout: 'centered' as const,
}
</script>

<template>
  <div ref="pageRef">
    <PageHero :hero="hero" />

    <section class="section-padding bg-ivory">
      <div class="container-wide">
        <SectionHeading
          heading-id="culture-heading"
          label="Culture"
          title="How We Work"
          description="Professional standards that define every engagement with the Family Office."
        />

        <ul class="reveal-hidden grid gap-4 sm:grid-cols-2">
          <li
            v-for="item in careersContent.culture"
            :key="item"
            class="board-card rounded-sm p-5 body-text text-slate-light"
          >
            {{ item }}
          </li>
        </ul>
      </div>
    </section>

    <section class="section-padding bg-ivory-dark/30">
      <div class="container-wide">
        <SectionHeading
          heading-id="areas-heading"
          label="Functions"
          title="Professional Areas"
        />

        <div class="grid gap-5 sm:grid-cols-2">
          <article
            v-for="area in careersContent.areas"
            :key="area.title"
            class="reveal-hidden board-card rounded-sm p-6 md:p-7"
          >
            <h3 class="heading-subsection text-charcoal">{{ area.title }}</h3>
            <p class="body-text mt-3">{{ area.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-padding bg-ivory">
      <div class="container-wide grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            heading-id="careers-process-heading"
            label="Process"
            title="Expression of Interest"
          />
          <ol class="reveal-hidden space-y-4 border-l-2 border-gold/30 pl-5">
            <li
              v-for="(step, index) in careersContent.process"
              :key="step"
              class="body-text text-slate-light"
            >
              <span class="mr-2 font-semibold text-gold-muted">{{ index + 1 }}.</span>
              {{ step }}
            </li>
          </ol>
        </div>

        <div class="reveal-hidden board-card rounded-sm p-6 md:p-8">
          <p class="body-text">{{ careersContent.note }}</p>
          <ButtonLink to="/contact" variant="primary" class="mt-6">
            Submit Expression of Interest
          </ButtonLink>
          <p class="mt-4 text-xs text-stone">
            Select "Careers & Talent" as your enquiry type on the contact form.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
