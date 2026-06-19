<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { usePortal } from '@/composables/usePortal'
import { useI18n } from '@/composables/useI18n'

withDefaults(
  defineProps<{
    dark?: boolean
  }>(),
  { dark: false },
)

const { portalUrl, hasPortalLink } = usePortal()
const { tNow } = useI18n()
</script>

<template>
  <section
    class="section-padding-compact"
    :class="dark ? 'bg-ink text-ivory' : 'bg-ivory'"
    aria-label="Family Office Portal access"
  >
    <div class="container-wide">
      <div
        class="reveal-hidden board-card mx-auto max-w-3xl rounded-sm p-8 text-center md:p-10"
        :class="dark ? 'border border-border-dark bg-ink/60' : ''"
      >
        <SectionHeading
          :label="tNow('portal.label', 'Private Access')"
          :title="tNow('portal.title', 'Family Office Portal')"
          :description="
            hasPortalLink
              ? tNow('portal.descriptionActive', 'Authorised family members and advisers access operational reporting through the private Family Office portal.')
              : tNow('portal.descriptionInactive', 'Operational reporting and secure document access are provided through a dedicated private portal for authorised family members and advisers.')
          "
          :dark="dark"
          align="center"
        />

        <p
          v-if="hasPortalLink"
          class="mx-auto mt-4 max-w-xl text-xs uppercase tracking-[0.15em]"
          :class="dark ? 'text-gold-light/70' : 'text-gold-muted'"
        >
          {{ tNow('portal.capabilities', 'Reporting, documents, and governance workflows for authorised users.') }}
        </p>

        <p
          class="mx-auto mt-6 max-w-xl text-sm leading-relaxed"
          :class="dark ? 'text-ivory/65' : 'text-stone'"
        >
          {{ tNow('portal.publicNote', 'This public website presents the institution\'s purpose, governance, and stewardship philosophy. It does not provide live portfolio data or operational access.') }}
        </p>

        <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
          <ButtonLink
            v-if="hasPortalLink"
            :to="portalUrl"
            external
            variant="primary"
          >
            {{ tNow('portal.access', 'Access Family Office Portal') }}
          </ButtonLink>
          <ButtonLink v-else to="/contact" variant="outline">
            {{ tNow('portal.enquiries', 'Portal Access Enquiries') }}
          </ButtonLink>
          <ButtonLink to="/wealth-stewardship" variant="ghost">
            {{ tNow('portal.wealthLink', 'Wealth Stewardship') }}
          </ButtonLink>
          <ButtonLink v-if="hasPortalLink" to="/adviser-engagement" variant="ghost">
            {{ tNow('footer.adviserEngagement', 'Adviser Engagement') }}
          </ButtonLink>
        </div>

        <p v-if="!hasPortalLink" class="mt-6 text-xs" :class="dark ? 'text-ivory/40' : 'text-stone'">
          {{ tNow('portal.pending', 'Portal link will be enabled when operational access is configured.') }}
        </p>
      </div>
    </div>
  </section>
</template>
