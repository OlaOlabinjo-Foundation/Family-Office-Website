<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import {
  investmentPolicy,
  boardCommittees,
  leadershipStructure,
  foundationRelationship,
} from '@/data/approvedContent'
import { brand } from '@/data/content'
import { chairmanLetter2026 } from '@/data/chairmanLetter'
import { chairmanLetter2027 } from '@/data/chairmanLetter2027'
import { foundationImpactSummary } from '@/data/foundationImpact'
import { useScrollReveal } from '@/composables/useMotion'

const route = useRoute()
const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)

const slug = route.params.slug as string

type DocumentContent = {
  title: string
  category: string
  updated: string
  sections: { heading?: string; paragraphs: string[]; list?: string[] }[]
}

const documents: Record<string, DocumentContent> = {
  'chairman-letter-2027': {
    title: chairmanLetter2027.title,
    category: chairmanLetter2027.category,
    updated: chairmanLetter2027.updated,
    sections: chairmanLetter2027.sections,
  },
  'chairman-letter-2026': {
    title: chairmanLetter2026.title,
    category: chairmanLetter2026.category,
    updated: chairmanLetter2026.updated,
    sections: chairmanLetter2026.sections,
  },
  'investment-policy-summary': {
    title: 'Investment Policy Summary',
    category: 'Investment',
    updated: 'June 2026',
    sections: [
      { paragraphs: [investmentPolicy.philosophy] },
      {
        heading: 'Investment Objectives',
        list: investmentPolicy.objectives,
      },
      {
        heading: 'Investment Principles',
        paragraphs: investmentPolicy.principles.map((p) => `${p.title}: ${p.description}`),
      },
      {
        heading: 'Permitted Asset Classes',
        list: investmentPolicy.assetClasses,
      },
      { paragraphs: [investmentPolicy.governance, investmentPolicy.legacy] },
    ],
  },
  'governance-overview': {
    title: 'Governance Framework Overview',
    category: 'Governance',
    updated: 'June 2026',
    sections: [
      {
        paragraphs: [
          `${brand.name} operates under board-led governance with defined committees, delegated mandates, and three lines of defence ensuring institutional accountability.`,
          leadershipStructure.chairmanNote,
        ],
      },
      {
        heading: 'Leadership Structure',
        paragraphs: [
          `${leadershipStructure.chairman.name} — ${leadershipStructure.chairman.title}`,
          `${leadershipStructure.executive.name} — ${leadershipStructure.executive.title}`,
        ],
        list: leadershipStructure.trustees.map((t) => `${t.name} — ${t.title}`),
      },
      ...boardCommittees.map((committee) => ({
        heading: committee.name,
        paragraphs: [
          `Lead: ${committee.lead}${committee.leadTitle ? ` (${committee.leadTitle})` : ''}`,
          committee.purpose,
        ],
      })),
    ],
  },
  'foundation-impact-summary': {
    title: foundationImpactSummary.title,
    category: foundationImpactSummary.category,
    updated: foundationImpactSummary.updated,
    sections: foundationImpactSummary.sections,
  },
  'foundation-overview': {
    title: 'Foundation & Philanthropy Overview',
    category: 'Philanthropy',
    updated: 'June 2026',
    sections: [
      { paragraphs: [foundationRelationship.intro, foundationRelationship.roles] },
      { heading: 'Profit Allocation Policy', paragraphs: [foundationRelationship.allocation] },
      { paragraphs: [foundationRelationship.independence, foundationRelationship.closing] },
      { heading: 'Stewardship Commitments', list: foundationRelationship.stewardshipPoints },
    ],
  },
}

const document = documents[slug]

function printDocument() {
  window.print()
}
</script>

<template>
  <div ref="pageRef">
    <article v-if="document" class="document-view">
      <header class="document-header heritage-pattern border-b border-border bg-charcoal text-ivory">
        <div class="container-fo section-padding-compact pt-10 lg:pt-12">
          <p class="section-label text-gold-light/80">{{ document.category }}</p>
          <h1 class="heading-display mt-4 max-w-3xl">{{ document.title }}</h1>
          <p class="mt-4 text-sm text-ivory/60">{{ brand.name }} · Updated {{ document.updated }}</p>
          <div class="mt-8 flex flex-wrap gap-4 print:hidden">
            <button
              type="button"
              class="bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-charcoal transition-colors hover:bg-gold-light"
              @click="printDocument"
            >
              Print / Save as PDF
            </button>
            <ButtonLink to="/resources" variant="outline" class="!border-ivory/30 !text-ivory">
              ← Document Centre
            </ButtonLink>
          </div>
        </div>
      </header>

      <div class="section-padding bg-ivory">
        <div class="container-fo max-w-3xl">
          <section
            v-for="(section, index) in document.sections"
            :key="index"
            class="reveal-hidden mb-10 last:mb-0"
          >
            <h2 v-if="section.heading" class="heading-subsection mb-4 text-charcoal">
              {{ section.heading }}
            </h2>
            <p
              v-for="(para, i) in section.paragraphs"
              :key="`p-${i}`"
              class="body-text mb-4 last:mb-0"
            >
              {{ para }}
            </p>
            <ul v-if="section.list" class="mt-4 space-y-2 border-l-2 border-gold/30 pl-5">
              <li v-for="item in section.list" :key="item" class="body-text text-slate-light">
                {{ item }}
              </li>
            </ul>
          </section>

          <footer class="document-footer mt-16 border-t border-border pt-8 text-sm text-stone">
            <p>Confidential — For authorised recipients only.</p>
            <p class="mt-2">© {{ new Date().getFullYear() }} {{ brand.name }}. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </article>

    <div v-else class="container-fo section-padding pt-32 text-center">
      <h1 class="heading-section text-charcoal">Document not found</h1>
      <ButtonLink to="/resources" variant="primary" class="mt-6">Return to Document Centre</ButtonLink>
    </div>
  </div>
</template>

<style scoped>
@media print {
  .document-header {
    background: white !important;
    color: black !important;
    padding-top: 0 !important;
  }

  .document-header h1,
  .document-header p {
    color: black !important;
  }

  .print\:hidden {
    display: none !important;
  }

  .document-footer {
    page-break-inside: avoid;
  }
}
</style>
