<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { searchSite } from '@/data/searchIndex'
import { useScrollReveal } from '@/composables/useMotion'

const route = useRoute()
const router = useRouter()
const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)

const query = ref((route.query.q as string) ?? '')
const results = ref(searchSite(query.value))

watch(
  () => route.query.q,
  (value) => {
    query.value = (value as string) ?? ''
    results.value = searchSite(query.value)
  },
  { immediate: true },
)

function submitSearch() {
  const trimmed = query.value.trim()
  router.replace({ path: '/search', query: trimmed ? { q: trimmed } : {} })
  results.value = searchSite(trimmed)
}
</script>

<template>
  <div ref="pageRef">
    <section class="section-padding bg-ivory pt-10 lg:pt-12" aria-labelledby="search-heading">
      <div class="container-fo max-w-3xl">
        <SectionHeading
          heading-id="search-heading"
          label="Discover"
          title="Search"
          description="Find pages, insights, and institutional documents across the public website."
        />

        <form class="reveal-hidden mt-8" role="search" @submit.prevent="submitSearch">
          <label for="site-search" class="sr-only">Search the website</label>
          <div class="flex flex-col gap-3 sm:flex-row">
            <input
              id="site-search"
              v-model="query"
              type="search"
              name="q"
              autocomplete="off"
              placeholder="Stewardship, governance, investment policy…"
              class="flex-1 border-b border-border bg-transparent py-3 text-sm text-charcoal outline-none transition-colors focus:border-gold"
            />
            <button
              type="submit"
              class="bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-navy"
            >
              Search
            </button>
          </div>
        </form>

        <div v-if="query.trim().length >= 2" class="mt-10">
          <p class="text-sm text-stone">
            {{ results.length }} result{{ results.length === 1 ? '' : 's' }} for
            <span class="text-charcoal">"{{ query.trim() }}"</span>
          </p>

          <ul v-if="results.length" class="mt-6 space-y-4">
            <li
              v-for="result in results"
              :key="result.path"
              class="reveal-hidden board-card rounded-sm p-5"
            >
              <p class="text-xs font-semibold uppercase tracking-[0.12em] text-gold-muted">
                {{ result.category }}
              </p>
              <RouterLink
                :to="result.path"
                class="heading-subsection mt-2 block text-charcoal transition-colors hover:text-gold-muted"
              >
                {{ result.title }}
              </RouterLink>
              <p class="body-text mt-2">{{ result.description }}</p>
            </li>
          </ul>

          <p v-else class="reveal-hidden mt-6 body-text">
            No matches found. Try governance, philanthropy, investment philosophy, or adviser
            engagement.
          </p>
        </div>

        <p v-else class="reveal-hidden mt-8 text-sm text-stone">
          Enter at least two characters to search. For confidential enquiries, use the
          <ButtonLink to="/contact" variant="ghost" class="!inline !px-0 !py-0">
            contact form
          </ButtonLink>.
        </p>
      </div>
    </section>
  </div>
</template>
