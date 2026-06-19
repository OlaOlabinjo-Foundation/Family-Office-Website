import {
  foundationRelationship,
  foundationMotto,
  foundationContact,
} from './approvedContent'
import { philanthropyAreas } from './content'

export const foundationImpactSummary = {
  title: 'Foundation Impact Summary',
  category: 'Philanthropy',
  updated: 'June 2026',
  sections: [
    {
      paragraphs: [
        foundationRelationship.intro,
        `"${foundationMotto}" — the guiding principle of the Ola Olabinjo Foundation.`,
      ],
    },
    {
      heading: 'Allocation & Commitment',
      paragraphs: [foundationRelationship.allocation, foundationRelationship.independence],
    },
    {
      heading: 'Impact Focus Areas',
      paragraphs: philanthropyAreas.map((area) => `${area.title}: ${area.description}`),
    },
    {
      heading: 'Stewardship Commitments',
      list: foundationRelationship.stewardshipPoints,
    },
    {
      heading: 'Foundation Contact',
      paragraphs: [
        foundationRelationship.closing,
        `For grant enquiries, partnerships, and philanthropic initiatives, contact the Foundation directly at ${foundationContact.email} or visit ${foundationContact.website}.`,
      ],
    },
  ],
}
