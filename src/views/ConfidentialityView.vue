<script setup lang="ts">
import LegalPageLayout from '@/components/layout/LegalPageLayout.vue'
import { brand } from '@/data/content'
import { site } from '@/config/site'
import { useScrollReveal } from '@/composables/useMotion'
import { ref } from 'vue'

const pageRef = ref<HTMLElement | null>(null)
useScrollReveal(pageRef)
</script>

<template>
  <div ref="pageRef">
    <LegalPageLayout
      label="Legal"
      title="Confidentiality Notice"
      description="Terms governing access to and use of information on this website."
    >
      <p>
        This website is the digital presence of {{ brand.name }}. Access to and use of this site
        is subject to the confidentiality terms set out below.
      </p>

      <h2>Restricted Access</h2>
      <p>
        Content on this website is intended for family principals, trustees, professional advisers,
        institutional partners, and other authorised recipients. The information presented is
        general in nature and does not constitute an offer, solicitation, or investment advice.
      </p>

      <h2>Non-Public Information</h2>
      <p>
        Nothing on this website should be interpreted as disclosure of non-public financial,
        investment, or family information. This public site does not provide live portfolio data,
        operational reporting, or secure document access — those are available only through the
        private Family Office portal for authorised recipients.
      </p>

      <h2>No Reliance</h2>
      <p>
        While we endeavour to ensure accuracy, the Family Office makes no representation or warranty
        regarding the completeness or suitability of website content for any particular purpose.
        Professional advisers should conduct their own due diligence.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        All content, design, branding, and materials on this website are the property of
        {{ brand.name }} or its licensors. Reproduction, distribution, or commercial use without
        prior written consent is prohibited.
      </p>

      <h2>Correspondence</h2>
      <p>
        Enquiries submitted through this website are treated as confidential to the extent permitted
        by law. The Family Office does not guarantee the security of information transmitted over
        the internet and recommends that highly sensitive matters be discussed through established
        secure channels.
      </p>

      <h2>Contact</h2>
      <p>
        For questions regarding this notice, contact
        <a :href="`mailto:${site.contactEmail}`" class="text-gold-muted hover:text-charcoal">{{ site.contactEmail }}</a>.
      </p>

      <p class="text-sm text-stone">Last updated: June 2026</p>
    </LegalPageLayout>
  </div>
</template>
