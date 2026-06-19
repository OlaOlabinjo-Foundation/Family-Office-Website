import { ref, computed } from 'vue'
import { site } from '@/config/site'
import { trackEvent } from '@/composables/useAnalytics'
import { enquiryRoutes, getEnquiryRoute } from '@/data/enquiryRouting'

export interface ContactFormData {
  name: string
  organisation: string
  email: string
  enquiryType: string
  message: string
  website: string
  consent: boolean
}

const enquiryTypes = enquiryRoutes.map(({ value, label }) => ({ value, label }))

function resolveContactEndpoint(): string {
  if (site.contactEndpoint) return site.contactEndpoint
  if (site.formspreeFormId) return `https://formspree.io/f/${site.formspreeFormId}`
  return `https://formsubmit.co/ajax/${encodeURIComponent(site.contactEmail)}`
}

export function useContactForm() {
  const form = ref<ContactFormData>({
    name: '',
    organisation: '',
    email: '',
    enquiryType: 'professional',
    message: '',
    website: '',
    consent: false,
  })

  const errors = ref<Partial<Record<keyof ContactFormData, string>>>({})
  const isSubmitting = ref(false)
  const submitted = ref(false)
  const submitError = ref('')

  const isValid = computed(() => Object.keys(errors.value).length === 0)
  const usesFormSubmit = computed(
    () => !site.contactEndpoint && !site.formspreeFormId,
  )
  const usesProductionEndpoint = computed(
    () => Boolean(site.contactEndpoint || site.formspreeFormId),
  )

  const activeRoute = computed(() => getEnquiryRoute(form.value.enquiryType))

  function validate(): boolean {
    const next: Partial<Record<keyof ContactFormData, string>> = {}

    if (form.value.website) {
      return false
    }

    if (form.value.name.trim().length < 2) {
      next.name = 'Please enter your full name.'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
      next.email = 'Please enter a valid email address.'
    }

    if (form.value.message.trim().length < 20) {
      next.message = 'Please provide a message of at least 20 characters.'
    }

    if (!form.value.consent) {
      next.consent = 'Please confirm you have read the Privacy Policy.'
    }

    errors.value = next
    return Object.keys(next).length === 0
  }

  async function submit(): Promise<void> {
    submitError.value = ''
    if (!validate()) return

    isSubmitting.value = true
    const endpoint = resolveContactEndpoint()

    try {
      const enquiryLabel =
        enquiryTypes.find((t) => t.value === form.value.enquiryType)?.label ??
        form.value.enquiryType

      const route = getEnquiryRoute(form.value.enquiryType)

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.value.name.trim(),
          organisation: form.value.organisation.trim(),
          email: form.value.email.trim(),
          enquiryType: enquiryLabel,
          routingDepartment: route?.department ?? 'Family Office',
          responseWindow: route?.responseWindow ?? '5 business days',
          message: form.value.message.trim(),
          _subject: `OOFO Enquiry: ${enquiryLabel}`,
          _template: 'table',
          _captcha: 'false',
          _honey: form.value.website,
        }),
      })

      if (!response.ok) {
        throw new Error('Submission failed')
      }

      submitted.value = true
      trackEvent('Contact Form', { type: enquiryLabel, department: route?.department ?? 'Family Office' })
    } catch {
      submitError.value = `Unable to submit your enquiry at this time. Please email ${site.contactEmail} directly.`
    } finally {
      isSubmitting.value = false
    }
  }

  function reset(): void {
    form.value = {
      name: '',
      organisation: '',
      email: '',
      enquiryType: 'professional',
      message: '',
      website: '',
      consent: false,
    }
    errors.value = {}
    submitted.value = false
    submitError.value = ''
  }

  return {
    form,
    errors,
    isSubmitting,
    submitted,
    submitError,
    isValid,
    usesFormSubmit,
    usesProductionEndpoint,
    activeRoute,
    enquiryTypes,
    submit,
    reset,
  }
}
