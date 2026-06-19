import { investmentPolicy } from './approvedContent'

export interface FocusPillar {
  title: string
  description: string
}

/** Public investment mandate — sector and asset focus (no portfolio disclosures) */
export const investmentFocus = {
  title: 'Strategic Investment Focus',
  subtitle: 'Areas of institutional interest',
  intro:
    'Leading single family offices communicate their mandate through asset class discipline, sector orientation, and geographic scope — not through public portfolio detail. The Ola Olabinjo Family Office follows the same institutional convention: we define where we deploy capital philosophically; we do not publish holdings, valuations, or performance on this website.',
  assetClassIntro:
    'Permitted asset classes under the Investment Policy Statement — evaluated through Investment Committee oversight and IPS discipline.',
  assetClassPillars: [
    {
      title: 'Public & Private Equities',
      description:
        'Listed and unlisted equity exposure aligned to long-term growth, governance quality, and resilient business models.',
    },
    {
      title: 'Fixed Income & Treasury',
      description:
        'Liquidity, capital preservation, and income instruments supporting family obligations and strategic flexibility.',
    },
    {
      title: 'Real Estate & Property',
      description:
        'Core, value-add, and strategic property interests across institutional-grade residential and commercial assets.',
    },
    {
      title: 'Infrastructure & Alternatives',
      description:
        'Project finance, development assets, and alternative strategies with multi-year return horizons.',
    },
    {
      title: 'Private Businesses & Direct Opportunities',
      description:
        'Operating interests, strategic holdings, and control or influence investments within the family mandate.',
    },
    {
      title: 'Venture & Growth Capital',
      description:
        'Selective growth-stage allocation where fundamentals, leadership, and alignment with legacy values are evident.',
    },
    {
      title: 'Impact & Sustainability',
      description:
        'Investments advancing environmental stewardship, community benefit, and measurable sustainability outcomes.',
    },
  ] satisfies FocusPillar[],
  sectorFocus: [
    {
      title: 'Energy & Natural Resources',
      description:
        'Oil, gas, power, and energy transition opportunities — informed by decades of infrastructure and project finance experience across Nigeria and Sub-Saharan Africa.',
    },
    {
      title: 'Infrastructure & Development Finance',
      description:
        'Transport, utilities, industrial development, and structured financing for projects with enduring economic utility.',
    },
    {
      title: 'Financial Services & Corporate Finance',
      description:
        'Banking, investment management, insurance, and corporate advisory ecosystems where institutional governance and prudence apply.',
    },
    {
      title: 'Real Estate & Land',
      description:
        'Residential, commercial, and strategic land holdings managed with generational continuity and disciplined capital allocation.',
    },
    {
      title: 'Technology & Cybersecurity',
      description:
        'Digital infrastructure, enterprise technology, and cybersecurity platforms operating across Africa and international markets.',
    },
    {
      title: 'Consumer, Industrial & Diversified Enterprise',
      description:
        'Telecommunications, consumer goods, and diversified operating businesses with capable management and long-term viability.',
    },
  ] satisfies FocusPillar[],
  geographicMandate: [
    {
      title: 'Nigeria',
      description:
        'Primary jurisdiction — heritage, enterprise origin, and the majority of family economic activity and philanthropic reach.',
    },
    {
      title: 'Sub-Saharan Africa',
      description:
        'Regional mandate across West and broader Sub-Saharan markets where governance, opportunity, and institutional partnerships align.',
    },
    {
      title: 'United Kingdom & International',
      description:
        'Cross-border diversification, correspondence presence, and global institutional relationships supporting treasury and legacy planning.',
    },
  ] satisfies FocusPillar[],
  disclaimer:
    'This summary describes strategic orientation only. It is not an offer, solicitation, or invitation to invest. Detailed portfolio information is available to authorised family members and professional counterparties through established governance channels.',
  approval: {
    status: 'Approved for public distribution',
    date: 'June 2026',
    authority: 'Investment Committee · Chairman',
  },
  policyReference: investmentPolicy.assetClasses,
}
