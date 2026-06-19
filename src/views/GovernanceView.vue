<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/layout/PageHero.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import PillarCard from '@/components/ui/PillarCard.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import GovernanceStructure from '@/components/governance/GovernanceStructure.vue'
import ThreeLinesOfDefence from '@/components/governance/ThreeLinesOfDefence.vue'
import GovernanceProfilesSection from '@/components/governance/GovernanceProfilesSection.vue'
import CommitteesSection from '@/components/governance/CommitteesSection.vue'
import LeadershipStructureSection from '@/components/governance/LeadershipStructureSection.vue'
import { governanceContent } from '@/data/content'
import { pageHeroes } from '@/data/pageHeroes'
import { useScrollReveal } from '@/composables/useMotion'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)
</script>

<template>
  <div ref="pageRef">
    <PageHero :hero="pageHeroes.governance!" />

    <section class="section-padding bg-ivory">
      <div class="container-wide">
        <SectionHeading
          label="Structure"
          title="Governance Framework"
          description="Boardroom-ready architecture ensuring accountability at every level."
        />

        <div class="grid gap-16 lg:grid-cols-2">
          <div>
            <h3 class="heading-subsection reveal-hidden mb-8 text-charcoal">
              Reporting Hierarchy
            </h3>
            <GovernanceStructure />
          </div>
          <div>
            <h3 class="heading-subsection reveal-hidden mb-8 text-charcoal">
              Risk Governance Model
            </h3>
            <ThreeLinesOfDefence />
          </div>
        </div>
      </div>
    </section>

    <CommitteesSection />
    <GovernanceProfilesSection />
    <LeadershipStructureSection />

    <section class="section-padding bg-parchment">
      <div class="container-wide">
        <SectionHeading label="Policies & Oversight" title="Governance Domains" />

        <div class="grid gap-5 sm:grid-cols-2">
          <PillarCard
            v-for="(item, index) in governanceContent.items"
            :key="item.title"
            :title="item.title"
            :description="item.description"
            :index="index"
            class="reveal-hidden"
          />
        </div>
      </div>
    </section>

    <section class="section-padding-compact bg-parchment">
      <div class="container-wide">
        <div
          class="accent-panel reveal-hidden flex flex-col items-start justify-between gap-6 rounded-sm p-6 md:flex-row md:items-center md:p-8"
        >
          <div class="max-w-xl">
            <p class="section-label">Resources</p>
            <h2 class="heading-subsection mt-2 text-charcoal">Governance Publications</h2>
            <p class="mt-3 text-sm leading-relaxed text-slate-light">
              Download the public governance framework overview and explore leadership profiles for
              the Board, committees, and Family Office executive team.
            </p>
          </div>
          <div class="flex flex-wrap gap-3">
            <ButtonLink to="/resources/governance-overview" variant="primary">
              Governance Overview
            </ButtonLink>
            <ButtonLink to="/governance" variant="outline">
              Leadership Profiles
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
