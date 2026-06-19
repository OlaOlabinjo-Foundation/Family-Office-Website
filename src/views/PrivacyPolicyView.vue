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
      title="Privacy Policy"
      description="How the Ola Olabinjo Family Office handles information collected through this website."
    >
      <p>
        {{ brand.name }} ("we", "our", "the Family Office") is committed to protecting the privacy
        of visitors to this website. This policy explains what information we collect, how we use
        it, and the choices available to you.
      </p>

      <h2>Information We Collect</h2>
      <p>We may collect the following information when you interact with this website:</p>
      <ul>
        <li>Contact details submitted through enquiry forms (name, organisation, email, message)</li>
        <li>Technical data such as browser type, device type, and approximate location</li>
        <li>Usage data including pages visited and time spent on the site, where analytics are enabled</li>
      </ul>

      <h2>How We Use Information</h2>
      <p>Information is used solely for legitimate family office purposes, including:</p>
      <ul>
        <li>Responding to professional, adviser, and partnership enquiries</li>
        <li>Maintaining website security and performance</li>
        <li>Understanding aggregate visitor patterns to improve the digital experience</li>
      </ul>
      <p>
        We do not sell personal information. We do not use this website for promotional marketing
        or unsolicited communications.
      </p>

      <h2>Analytics</h2>
      <p>
        Where enabled, we use privacy-conscious analytics that do not employ cross-site tracking
        cookies. Analytics data is aggregated and cannot be used to identify individual visitors.
      </p>

      <h2>Data Retention</h2>
      <p>
        Enquiry correspondence is retained only for as long as necessary to respond, maintain
        records, and comply with applicable legal and governance obligations.
      </p>

      <h2>Security</h2>
      <p>
        We apply appropriate technical and organisational measures to protect information
        transmitted through this website. No method of electronic transmission is entirely secure;
        we encourage professional correspondents to avoid sharing sensitive financial or personal
        data via web forms.
      </p>

      <h2>Your Rights</h2>
      <p>
        Depending on your jurisdiction, you may have rights to access, correct, or request deletion
        of personal information we hold about you. To exercise these rights, contact us at
        <a :href="`mailto:${site.contactEmail}`" class="text-gold-muted hover:text-charcoal">{{ site.contactEmail }}</a>.
      </p>

      <h2>Updates</h2>
      <p>
        This policy may be updated periodically. The current version is published on this page.
        Continued use of the website constitutes acceptance of the updated policy.
      </p>

      <p class="text-sm text-stone">Last updated: June 2026</p>
    </LegalPageLayout>
  </div>
</template>
