import type { LocaleCode } from '@/data/localeFr'

export type MessageTree = {
  [key: string]: string | MessageTree
}

export const messages: Record<LocaleCode, MessageTree> = {
  en: {
    nav: {
      familyOffice: 'The Family Office',
      leadership: 'Leadership',
      governance: 'Governance',
      wealthStewardship: 'Wealth Stewardship',
      investmentPhilosophy: 'Investment Philosophy',
      legacy: 'Legacy & Continuity',
      philanthropy: 'Philanthropy',
      contact: 'Contact',
      search: 'Search',
      portal: 'Portal',
    },
    footer: {
      navigation: 'Navigation',
      resources: 'Resources',
      engagement: 'Engagement',
      engagementText:
        'For professional enquiries, adviser engagement, and partnership opportunities.',
      secureContact: 'Secure Contact',
      portal: 'Family Office Portal',
      foundation: 'Ola Olabinjo Foundation',
      rights: 'All rights reserved.',
      confidential: 'Confidential — For authorised recipients only.',
      insights: 'Insights',
      documentCentre: 'Document Centre',
      adviserEngagement: 'Adviser Engagement',
      mediaKit: 'Media Kit',
      careers: 'Careers',
      privacy: 'Privacy Policy',
      confidentiality: 'Confidentiality Notice',
    },
    contact: {
      label: 'Engagement',
      title: 'Contact & Enquiries',
      description:
        'For secure, professional correspondence. All enquiries are treated with discretion.',
      submit: 'Submit Enquiry',
      submitting: 'Submitting…',
      routingPrefix: 'Routed to',
      routingSuffix: '— response within',
    },
    portal: {
      label: 'Private Access',
      title: 'Family Office Portal',
      descriptionActive:
        'Authorised family members and advisers access operational reporting through the private Family Office portal.',
      descriptionInactive:
        'Operational reporting and secure document access are provided through a dedicated private portal for authorised family members and advisers.',
      publicNote:
        'This public website presents the institution\'s purpose, governance, and stewardship philosophy. It does not provide live portfolio data or operational access.',
      access: 'Access Family Office Portal',
      enquiries: 'Portal Access Enquiries',
      wealthLink: 'Wealth Stewardship',
      pending: 'Portal link will be enabled when operational access is configured.',
      capabilities: 'Reporting, documents, and governance workflows for authorised users.',
    },
    hero: {
      established: 'Est. 2026 — A Single Family Office',
      tagline:
        'A Family Office Dedicated to Wealth Stewardship, Governance Excellence, and Generational Legacy.',
      familyOffice: 'Family Office',
      ctaFamilyOffice: 'The Family Office',
      ctaContact: 'Contact',
      scroll: 'Scroll to explore',
    },
    brand: {
      description:
        'The Ola Olabinjo Family Office provides structured oversight of family wealth, strategic assets, governance, philanthropy, and succession to preserve value across generations.',
    },
  },
  fr: {
    nav: {
      familyOffice: 'Le Family Office',
      leadership: 'Direction',
      governance: 'Gouvernance',
      wealthStewardship: 'Gestion patrimoniale',
      investmentPhilosophy: 'Philosophie d\'investissement',
      legacy: 'Héritage & Continuité',
      philanthropy: 'Philanthropie',
      contact: 'Contact',
      search: 'Recherche',
      portal: 'Portail',
    },
    footer: {
      navigation: 'Navigation',
      resources: 'Ressources',
      engagement: 'Relations institutionnelles',
      engagementText:
        'Pour les demandes professionnelles, l\'engagement des conseillers et les partenariats.',
      secureContact: 'Contact sécurisé',
      portal: 'Portail Family Office',
      foundation: 'Fondation Ola Olabinjo',
      rights: 'Tous droits réservés.',
      confidential: 'Confidentiel — Réservé aux destinataires autorisés.',
      insights: 'Perspectives',
      documentCentre: 'Centre documentaire',
      adviserEngagement: 'Engagement conseillers',
      mediaKit: 'Kit média',
      careers: 'Carrières',
      privacy: 'Politique de confidentialité',
      confidentiality: 'Avis de confidentialité',
    },
    contact: {
      label: 'Relations',
      title: 'Contact & Demandes',
      description:
        'Correspondance professionnelle sécurisée. Toutes les demandes sont traitées avec discrétion.',
      submit: 'Envoyer la demande',
      submitting: 'Envoi en cours…',
      routingPrefix: 'Orienté vers',
      routingSuffix: '— réponse sous',
    },
    portal: {
      label: 'Accès privé',
      title: 'Portail Family Office',
      descriptionActive:
        'Les membres autorisés de la famille et les conseillers accèdent aux rapports opérationnels via le portail privé.',
      descriptionInactive:
        'Les rapports opérationnels et l\'accès sécurisé aux documents sont fournis via un portail privé dédié.',
      publicNote:
        'Ce site public présente la mission, la gouvernance et la philosophie de gestion. Il ne fournit pas de données de portefeuille en direct.',
      access: 'Accéder au portail',
      enquiries: 'Demandes d\'accès au portail',
      wealthLink: 'Gestion patrimoniale',
      pending: 'Le lien du portail sera activé lorsque l\'accès opérationnel sera configuré.',
      capabilities: 'Rapports, documents et workflows de gouvernance pour utilisateurs autorisés.',
    },
    hero: {
      established: 'Fondé en 2026 — Family office privé',
      tagline:
        'Un family office dédié à la préservation du patrimoine, l\'excellence en gouvernance et l\'héritage intergénérationnel.',
      familyOffice: 'Family Office',
      ctaFamilyOffice: 'Le Family Office',
      ctaContact: 'Contact sécurisé',
      scroll: 'Défiler pour explorer',
    },
    brand: {
      description:
        'Le Family Office Ola Olabinjo assure une supervision structurée du patrimoine familial, des actifs stratégiques, de la gouvernance, de la philanthropie et de la succession.',
    },
  },
}

/** Map route paths to nav translation keys */
export const navPathKeys = {
  '/family-office': 'familyOffice',
  '/leadership': 'leadership',
  '/governance': 'governance',
  '/wealth-stewardship': 'wealthStewardship',
  '/investment-philosophy': 'investmentPhilosophy',
  '/legacy': 'legacy',
  '/philanthropy': 'philanthropy',
  '/contact': 'contact',
} as const

export const footerPathKeys = {
  '/insights': 'insights',
  '/resources': 'documentCentre',
  '/adviser-engagement': 'adviserEngagement',
  '/media-kit': 'mediaKit',
  '/careers': 'careers',
  '/privacy': 'privacy',
  '/confidentiality': 'confidentiality',
} as const

function resolvePath(obj: MessageTree, path: string): string | undefined {
  const value = path.split('.').reduce<MessageTree | string | undefined>((acc, key) => {
    if (acc && typeof acc === 'object' && key in acc) {
      return acc[key] as MessageTree | string
    }
    return undefined
  }, obj)
  return typeof value === 'string' ? value : undefined
}

export function translate(locale: LocaleCode, key: string, fallback = ''): string {
  return resolvePath(messages[locale], key) ?? resolvePath(messages.en, key) ?? fallback
}
