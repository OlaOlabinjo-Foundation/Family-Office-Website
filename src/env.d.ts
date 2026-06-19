/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}

interface ImportMetaEnv {
  readonly VITE_SITE_URL: string
  readonly VITE_FOUNDATION_URL: string
  readonly VITE_PORTAL_URL: string
  readonly VITE_CONTACT_ENDPOINT: string
  readonly VITE_CONTACT_EMAIL: string
  readonly VITE_FORMSPREE_FORM_ID: string
  readonly VITE_PLAUSIBLE_DOMAIN: string
  readonly VITE_PLAUSIBLE_SCRIPT: string
  readonly VITE_GSC_VERIFICATION: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
