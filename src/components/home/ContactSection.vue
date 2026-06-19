<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import { useContactForm } from '@/composables/useContactForm'
import { familyOfficeContact, foundationContact } from '@/data/approvedContent'
import { site } from '@/config/site'
import { useI18n } from '@/composables/useI18n'

const { tNow } = useI18n()
const {
  form,
  errors,
  isSubmitting,
  submitted,
  submitError,
  enquiryTypes,
  submit,
  reset,
  usesFormSubmit,
  usesProductionEndpoint,
  activeRoute,
} = useContactForm()
</script>

<template>
  <section id="contact" class="section-padding bg-ivory" aria-labelledby="contact-heading">
    <div class="container-wide">
      <div class="grid gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading
            heading-id="contact-heading"
            :label="tNow('contact.label', 'Engagement')"
            :title="tNow('contact.title', 'Contact & Enquiries')"
            :description="tNow('contact.description', 'For secure, professional correspondence. All enquiries are treated with discretion.')"
          />

          <div class="reveal-hidden mt-8 space-y-8">
            <div>
              <h3 class="text-sm font-semibold uppercase tracking-wider text-charcoal">
                Family Office
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-stone">
                {{ familyOfficeContact.jurisdiction }}
              </p>
              <dl class="mt-4 space-y-4 text-sm text-stone">
                <div>
                  <dt class="font-semibold uppercase tracking-wider text-charcoal/80">Email</dt>
                  <dd class="mt-1">
                    <a
                      :href="`mailto:${familyOfficeContact.email}`"
                      class="transition-colors hover:text-charcoal"
                    >
                      {{ familyOfficeContact.email }}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt class="font-semibold uppercase tracking-wider text-charcoal/80">
                    {{ familyOfficeContact.nigeriaOffice.label }}
                  </dt>
                  <dd class="mt-1 leading-relaxed">
                    <template
                      v-for="(line, index) in familyOfficeContact.nigeriaOffice.lines"
                      :key="line"
                    >
                      {{ line }}<br v-if="index < familyOfficeContact.nigeriaOffice.lines.length - 1" />
                    </template>
                  </dd>
                </div>
                <div>
                  <dt class="font-semibold uppercase tracking-wider text-charcoal/80">
                    {{ familyOfficeContact.ukOffice.label }}
                  </dt>
                  <dd class="mt-1 leading-relaxed">
                    <template
                      v-for="(line, index) in familyOfficeContact.ukOffice.lines"
                      :key="line"
                    >
                      {{ line }}<br v-if="index < familyOfficeContact.ukOffice.lines.length - 1" />
                    </template>
                  </dd>
                </div>
              </dl>
              <p class="mt-4 text-sm text-stone">{{ familyOfficeContact.responseNote }}</p>
              <p class="mt-2 text-sm text-stone">
                For institutions and advisers:
                {{ familyOfficeContact.routingNote }}
                <RouterLink
                  to="/adviser-engagement"
                  class="text-charcoal underline-offset-2 hover:underline"
                >
                  View engagement guidelines →
                </RouterLink>
              </p>
            </div>

            <div>
              <h3 class="text-sm font-semibold uppercase tracking-wider text-charcoal">
                Foundation Enquiries
              </h3>
              <p class="mt-2 text-sm text-stone">
                For philanthropic initiatives, grant enquiries, and Foundation partnerships, please
                contact the Ola Olabinjo Foundation directly.
              </p>
              <dl class="mt-4 space-y-2 text-sm text-stone">
                <div>
                  <dt class="sr-only">Telephone</dt>
                  <dd>
                    <a
                      :href="`tel:${foundationContact.phone.replace(/\s/g, '')}`"
                      class="transition-colors hover:text-charcoal"
                    >
                      {{ foundationContact.phone }}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt class="sr-only">Email</dt>
                  <dd>
                    <a
                      :href="`mailto:${foundationContact.email}`"
                      class="transition-colors hover:text-charcoal"
                    >
                      {{ foundationContact.email }}
                    </a>
                  </dd>
                </div>
              </dl>
              <ButtonLink :to="site.foundationUrl" variant="ghost" external class="mt-3">
                Visit Foundation Website →
              </ButtonLink>
            </div>
          </div>
        </div>

        <div class="reveal-hidden">
          <form
            v-if="!submitted"
            class="board-card relative rounded-sm p-6 md:p-8"
            novalidate
            @submit.prevent="submit"
          >
            <div class="grid gap-5">
              <div class="absolute -left-[9999px]" aria-hidden="true">
                <label for="website">Website</label>
                <input id="website" v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
              </div>

              <div>
                <label for="name" class="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                  Full Name
                </label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  required
                  autocomplete="name"
                  class="mt-2 w-full border-b bg-transparent py-2 text-sm text-charcoal outline-none transition-colors focus:border-gold"
                  :class="errors.name ? 'border-red-400/60' : 'border-border'"
                  @input="delete errors.name"
                />
                <p v-if="errors.name" class="mt-1 text-xs text-red-600" role="alert">{{ errors.name }}</p>
              </div>

              <div>
                <label
                  for="organisation"
                  class="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                >
                  Organisation
                </label>
                <input
                  id="organisation"
                  v-model="form.organisation"
                  type="text"
                  autocomplete="organization"
                  class="mt-2 w-full border-b border-border bg-transparent py-2 text-sm text-charcoal outline-none transition-colors focus:border-gold"
                />
              </div>

              <div>
                <label for="email" class="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                  Email Address
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  autocomplete="email"
                  class="mt-2 w-full border-b bg-transparent py-2 text-sm text-charcoal outline-none transition-colors focus:border-gold"
                  :class="errors.email ? 'border-red-400/60' : 'border-border'"
                  @input="delete errors.email"
                />
                <p v-if="errors.email" class="mt-1 text-xs text-red-600" role="alert">{{ errors.email }}</p>
              </div>

              <div>
                <label
                  for="enquiry-type"
                  class="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                >
                  Enquiry Type
                </label>
                <select
                  id="enquiry-type"
                  v-model="form.enquiryType"
                  class="mt-2 w-full border-b border-border bg-transparent py-2 text-sm text-charcoal outline-none transition-colors focus:border-gold"
                >
                  <option v-for="type in enquiryTypes" :key="type.value" :value="type.value">
                    {{ type.label }}
                  </option>
                </select>
                <p v-if="activeRoute" class="mt-3 text-xs leading-relaxed text-stone">
                  {{ tNow('contact.routingPrefix', 'Routed to') }}
                  <span class="text-charcoal">{{ activeRoute.department }}</span>
                  {{ tNow('contact.routingSuffix', '— response within') }}
                  {{ activeRoute.responseWindow }}.
                </p>
              </div>

              <div>
                <label
                  for="message"
                  class="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  v-model="form.message"
                  required
                  rows="4"
                  class="mt-2 w-full resize-none border-b bg-transparent py-2 text-sm text-charcoal outline-none transition-colors focus:border-gold"
                  :class="errors.message ? 'border-red-400/60' : 'border-border'"
                  @input="delete errors.message"
                />
                <p v-if="errors.message" class="mt-1 text-xs text-red-600" role="alert">{{ errors.message }}</p>
              </div>

              <div>
                <label class="flex items-start gap-3 text-sm text-stone">
                  <input
                    v-model="form.consent"
                    type="checkbox"
                    class="mt-0.5 h-4 w-4 shrink-0 accent-charcoal"
                    @change="delete errors.consent"
                  />
                  <span>
                    I have read the
                    <RouterLink to="/privacy" class="text-charcoal underline-offset-2 hover:underline">
                      Privacy Policy
                    </RouterLink>
                    and understand how my information will be handled.
                  </span>
                </label>
                <p v-if="errors.consent" class="mt-1 text-xs text-red-600" role="alert">{{ errors.consent }}</p>
              </div>

              <p v-if="submitError" class="text-sm text-red-600" role="alert">{{ submitError }}</p>

              <button
                type="submit"
                class="mt-2 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-navy disabled:cursor-not-allowed disabled:opacity-60"
                :disabled="isSubmitting"
              >
                {{ isSubmitting ? tNow('contact.submitting', 'Submitting…') : tNow('contact.submit', 'Submit Enquiry') }}
              </button>

              <p class="text-xs text-stone">
                Information submitted through this form is treated as confidential.
              </p>
              <p v-if="usesProductionEndpoint" class="text-xs text-stone">
                Enquiries are delivered securely to the family office team at
                {{ site.contactEmail }}.
              </p>
              <p v-else-if="usesFormSubmit" class="text-xs text-stone">
                Enquiries are delivered securely to {{ site.contactEmail }} via encrypted
                submission. Configure Formspree in production for institutional delivery.
              </p>
            </div>
          </form>

          <div v-else class="board-card rounded-sm p-8 text-center">
            <p class="font-serif text-xl text-charcoal">Thank you for your enquiry.</p>
            <p class="mt-3 text-sm text-stone">
              Your message has been received and will be reviewed with discretion.
            </p>
            <button
              type="button"
              class="mt-6 text-xs font-semibold uppercase tracking-[0.15em] text-gold-muted transition-colors hover:text-charcoal"
              @click="reset"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
