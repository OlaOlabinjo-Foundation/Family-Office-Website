<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ProfileAvatar from '@/components/governance/ProfileAvatar.vue'
import { governanceProfiles, type GovernanceProfile } from '@/data/governanceProfiles'

const categoryOrder: GovernanceProfile['category'][] = [
  'Chairman',
  'Executive',
  'Trustee',
  'Committee',
]

const grouped = categoryOrder.map((category) => ({
  category,
  profiles: governanceProfiles.filter((p) => p.category === category),
}))
</script>

<template>
  <section class="section-padding bg-parchment" aria-labelledby="governance-profiles-heading">
    <div class="container-wide">
      <div class="reveal-hidden mb-12 max-w-2xl">
        <p class="section-label">People</p>
        <div class="gold-line mt-4" />
        <h2 id="governance-profiles-heading" class="heading-section mt-6 text-charcoal">
          Leadership & Governance
        </h2>
        <p class="body-text mt-4">
          Named individuals responsible for oversight, execution, and committee leadership across
          the Family Office.
        </p>
      </div>

      <div class="space-y-12">
        <div v-for="group in grouped" :key="group.category">
          <h3 class="reveal-hidden section-label mb-6 text-stone">{{ group.category }}</h3>
          <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <article
              v-for="profile in group.profiles"
              :key="profile.id"
              class="reveal-hidden board-card flex flex-col rounded-sm p-6 md:p-7"
            >
              <ProfileAvatar
                :name="profile.name"
                :photo="profile.photo"
                :category="profile.category"
              />
              <h4 class="heading-subsection text-charcoal">{{ profile.name }}</h4>
              <p class="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-gold-muted">
                {{ profile.role }}
              </p>
              <p class="body-text mt-4 flex-1">{{ profile.summary }}</p>
              <RouterLink
                v-if="profile.link"
                :to="profile.link"
                class="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-muted transition-colors hover:text-charcoal"
              >
                Full profile →
              </RouterLink>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
