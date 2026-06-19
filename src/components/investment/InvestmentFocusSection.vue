<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import InvestmentMandateMap from '@/components/investment/InvestmentMandateMap.vue'
import { investmentFocus } from '@/data/investmentFocus'

withDefaults(
  defineProps<{
    compact?: boolean
    dark?: boolean
  }>(),
  { compact: false, dark: false },
)
</script>

<template>
  <section
    class="section-padding"
    :class="dark ? 'bg-ink text-ivory' : 'bg-parchment'"
    aria-labelledby="investment-focus-heading"
  >
    <div class="container-wide">
      <SectionHeading
        heading-id="investment-focus-heading"
        label="Investment Mandate"
        :title="investmentFocus.title"
        :description="compact ? investmentFocus.subtitle : investmentFocus.intro"
        :dark="dark"
        :align="compact ? 'left' : 'center'"
      />

      <div v-if="!compact" class="reveal-hidden mx-auto mt-6 max-w-3xl text-center">
        <p class="body-text" :class="dark ? 'text-ivory/65' : ''">
          {{ investmentFocus.assetClassIntro }}
        </p>
        <p
          v-if="investmentFocus.approval"
          class="mt-4 text-xs uppercase tracking-[0.12em]"
          :class="dark ? 'text-gold-light/70' : 'text-stone'"
        >
          {{ investmentFocus.approval.status }} · {{ investmentFocus.approval.date }} ·
          {{ investmentFocus.approval.authority }}
        </p>
      </div>

      <div v-if="!compact" class="reveal-hidden mt-10">
        <InvestmentMandateMap :dark="dark" />
      </div>

      <div class="mt-12 space-y-14">
        <div>
          <h3
            class="reveal-hidden heading-subsection"
            :class="dark ? 'text-ivory' : 'text-charcoal'"
          >
            Asset Class Mandate
          </h3>
          <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <article
              v-for="pillar in investmentFocus.assetClassPillars"
              :key="pillar.title"
              class="reveal-hidden rounded-sm border p-5"
              :class="
                dark
                  ? 'border-border-dark bg-ink/50'
                  : 'board-card border-border bg-ivory/80'
              "
            >
              <h4
                class="text-sm font-semibold uppercase tracking-[0.1em]"
                :class="dark ? 'text-gold-light' : 'text-gold-muted'"
              >
                {{ pillar.title }}
              </h4>
              <p
                class="mt-2 text-sm leading-relaxed"
                :class="dark ? 'text-ivory/65' : 'text-slate-light'"
              >
                {{ pillar.description }}
              </p>
            </article>
          </div>
        </div>

        <div class="grid gap-12 lg:grid-cols-2">
          <div>
            <h3
              class="reveal-hidden heading-subsection"
              :class="dark ? 'text-ivory' : 'text-charcoal'"
            >
              Sector Focus
            </h3>
            <p
              v-if="!compact"
              class="reveal-hidden mt-3 text-sm leading-relaxed"
              :class="dark ? 'text-ivory/60' : 'text-stone'"
            >
              Strategic sectors reflecting the family's enterprise heritage and long-term
              institutional orientation — consistent with how leading African and global family
              offices define their economic footprint.
            </p>
            <ul class="mt-6 space-y-4">
              <li
                v-for="sector in investmentFocus.sectorFocus"
                :key="sector.title"
                class="reveal-hidden border-l-2 pl-4"
                :class="dark ? 'border-gold-light/30' : 'border-gold/30'"
              >
                <p class="text-sm font-medium" :class="dark ? 'text-ivory' : 'text-charcoal'">
                  {{ sector.title }}
                </p>
                <p
                  class="mt-1 text-sm leading-relaxed"
                  :class="dark ? 'text-ivory/60' : 'text-stone'"
                >
                  {{ sector.description }}
                </p>
              </li>
            </ul>
          </div>

          <div>
            <h3
              class="reveal-hidden heading-subsection"
              :class="dark ? 'text-ivory' : 'text-charcoal'"
            >
              Geographic Mandate
            </h3>
            <ul class="mt-6 space-y-4">
              <li
                v-for="region in investmentFocus.geographicMandate"
                :key="region.title"
                class="reveal-hidden rounded-sm border p-5"
                :class="
                  dark
                    ? 'border-border-dark bg-ink/40'
                    : 'board-card border-border'
                "
              >
                <p class="font-serif text-xl" :class="dark ? 'text-gold-light' : 'text-forest'">
                  {{ region.title }}
                </p>
                <p
                  class="mt-2 text-sm leading-relaxed"
                  :class="dark ? 'text-ivory/65' : 'text-slate-light'"
                >
                  {{ region.description }}
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <p
        class="reveal-hidden mt-12 text-center text-xs leading-relaxed"
        :class="dark ? 'text-ivory/45' : 'text-stone'"
      >
        {{ investmentFocus.disclaimer }}
      </p>

      <div v-if="compact" class="reveal-hidden mt-8 flex flex-wrap gap-4">
        <ButtonLink to="/investment-philosophy" :variant="dark ? 'primary' : 'outline'">
          Full Investment Philosophy
        </ButtonLink>
        <ButtonLink
          to="/resources/investment-policy-summary"
          :variant="dark ? 'outline' : 'ghost'"
          :class="
            dark
              ? '!border-ivory/30 !text-ivory hover:!border-gold-light'
              : undefined
          "
        >
          Policy Summary →
        </ButtonLink>
      </div>
    </div>
  </section>
</template>
