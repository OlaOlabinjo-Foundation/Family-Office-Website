import { brand } from './content'
import { familyMotto, stewardshipPrinciple } from './approvedContent'

/** Draft template — populate annually; published when Chairman approves */
export const chairmanLetter2027 = {
  title: "Chairman's Letter 2027",
  category: 'Leadership',
  updated: 'Draft template — January 2027',
  attribution: 'Otunba Olasunkanmi Sakirudeen Olabinjo, Founder and Chairman',
  status: 'Template',
  sections: [
    {
      paragraphs: [
        'Dear Friends and Professional Counterparties,',
        '[Opening reflection on the year — stewardship, governance, and family unity.]',
      ],
    },
    {
      heading: 'Year in Review',
      paragraphs: [
        '[Summary of institutional milestones — governance, investment discipline, Foundation activity, and family continuity initiatives.]',
        '[Reference to macro environment and long-term orientation without portfolio disclosure.]',
      ],
    },
    {
      heading: 'Stewardship Commitment',
      paragraphs: [
        stewardshipPrinciple,
        `${brand.name} remains guided by ${familyMotto}`,
        '[Affirmation of IPS discipline, committee oversight, and adviser relationships.]',
      ],
    },
    {
      heading: 'Looking Ahead',
      paragraphs: [
        '[Forward-looking priorities for the coming year — succession, philanthropy, institutional partnerships.]',
        '[Closing gratitude and commitment to discretion.]',
        'With warm regards,',
        'Otunba Olasunkanmi Sakirudeen Olabinjo',
        'Founder and Chairman',
      ],
    },
  ],
}
