<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import PillarCard from '@/components/ui/PillarCard.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import PortalAccessSection from '@/components/home/PortalAccessSection.vue'
import InvestmentFocusSection from '@/components/investment/InvestmentFocusSection.vue'
import { wealthContent, wealthStewardshipModel } from '@/data/content'
import { pageHeroes } from '@/data/pageHeroes'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)
</script>

<template>
  <div ref="pageRef">
    <PageHero :hero="pageHeroes['wealth-stewardship']!" />

    <section class="section-padding bg-ivory">
      <div class="container-wide">
        <SectionHeading
          label="Model"
          title="Wealth Stewardship Framework"
          description="Six interconnected domains ensuring comprehensive oversight of the Ola Olabinjo family portfolio."
        />

        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="(item, index) in wealthStewardshipModel"
            :key="item.title"
            class="reveal-hidden board-card rounded-sm p-6 md:p-8"
          >
            <span class="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-gold-muted">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <h3 class="heading-subsection mt-3 text-charcoal">{{ item.title }}</h3>
            <p class="mt-3 text-sm leading-relaxed text-slate-light">{{ item.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <PortalAccessSection />

    <InvestmentFocusSection />

    <section class="section-padding-compact bg-parchment">
      <div class="container-fo max-w-3xl text-center">
        <p class="reveal-hidden body-text">
          Our investment approach is guided by a formal Investment Policy Statement, available in
          public summary form.
        </p>
        <div class="reveal-hidden mt-6 flex flex-wrap justify-center gap-4">
          <ButtonLink to="/investment-philosophy" variant="outline">
            Investment Philosophy
          </ButtonLink>
          <ButtonLink to="/resources/investment-policy-summary" variant="ghost">
            Policy Summary (PDF) →
          </ButtonLink>
        </div>
      </div>
    </section>

    <section class="section-padding bg-ivory">
      <div class="container-wide">
        <SectionHeading label="Domains" title="Wealth Stewardship Areas" />

        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <PillarCard
            v-for="(item, index) in wealthContent.items"
            :key="item.title"
            :title="item.title"
            :description="item.description"
            :index="index"
            class="reveal-hidden"
          />
        </div>
      </div>
    </section>
  </div>
</template>
