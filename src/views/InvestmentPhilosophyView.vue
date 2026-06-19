<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import InvestmentFocusSection from '@/components/investment/InvestmentFocusSection.vue'
import { investmentPolicy, familyMotto, stewardshipPrinciple } from '@/data/approvedContent'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)
</script>

<template>
  <div ref="pageRef">
    <section class="heritage-pattern section-padding pt-10 pb-12 lg:pt-12">
      <div class="container-fo text-center">
        <p class="section-label text-gold-light/80 reveal-hidden">Wealth Stewardship</p>
        <h1 class="heading-display mt-6 text-ivory reveal-hidden">Investment Policy Statement</h1>
        <p class="body-large mx-auto mt-6 max-w-2xl text-ivory/70 reveal-hidden">
          Public summary of the Ola Olabinjo Family Office investment philosophy, objectives, and
          governance framework.
        </p>
      </div>
    </section>

    <section class="section-padding bg-ivory">
      <div class="container-fo max-w-3xl">
        <SectionHeading label="Philosophy" title="Our Investment Philosophy" />
        <p
          v-for="(para, i) in investmentPolicy.philosophy.split('\n\n')"
          :key="i"
          class="reveal-hidden body-text mt-4 first:mt-0"
        >
          {{ para }}
        </p>
      </div>
    </section>

    <section class="section-padding bg-ivory-dark/30">
      <div class="container-wide">
        <SectionHeading
          label="Objectives"
          title="Investment Objectives"
          description="The primary objectives of the Family Office investment programme."
        />
        <ul class="reveal-hidden mx-auto max-w-3xl space-y-3">
          <li
            v-for="objective in investmentPolicy.objectives"
            :key="objective"
            class="flex gap-3 body-text"
          >
            <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            {{ objective }}
          </li>
        </ul>
      </div>
    </section>

    <section class="section-padding bg-ivory">
      <div class="container-wide">
        <SectionHeading label="Principles" title="Investment Principles" />
        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="principle in investmentPolicy.principles"
            :key="principle.title"
            class="reveal-hidden board-card rounded-sm p-6"
          >
            <h3 class="heading-subsection text-charcoal">{{ principle.title }}</h3>
            <p class="body-text mt-3">{{ principle.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <InvestmentFocusSection dark />

    <section class="section-padding bg-ivory">
      <div class="container-fo max-w-3xl space-y-10">
        <div class="reveal-hidden">
          <h2 class="heading-subsection text-charcoal">Governance and Oversight</h2>
          <p
            v-for="(para, i) in investmentPolicy.governance.split('\n\n')"
            :key="i"
            class="body-text mt-4"
          >
            {{ para }}
          </p>
        </div>
        <div class="reveal-hidden">
          <h2 class="heading-subsection text-charcoal">Commitment to Legacy</h2>
          <p
            v-for="(para, i) in investmentPolicy.legacy.split('\n\n')"
            :key="i"
            class="body-text mt-4"
          >
            {{ para }}
          </p>
        </div>
        <blockquote class="reveal-hidden border-l-2 border-gold/40 pl-6">
          <p class="font-serif text-lg italic text-charcoal">{{ stewardshipPrinciple }}</p>
          <p class="mt-3 text-sm uppercase tracking-[0.15em] text-stone">{{ familyMotto }}</p>
        </blockquote>
        <div class="reveal-hidden flex flex-wrap gap-4">
          <ButtonLink to="/resources/investment-policy-summary" variant="primary">
            Download Summary
          </ButtonLink>
          <ButtonLink to="/wealth-stewardship" variant="outline">Wealth Stewardship</ButtonLink>
        </div>
      </div>
    </section>
  </div>
</template>
