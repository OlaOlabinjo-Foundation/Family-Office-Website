import { chairman, foundingHistory, familyMotto } from './approvedContent'
import { brand } from './content'

export const chairmanLetter2026 = {
  title: "Chairman's Letter 2026",
  category: 'Leadership',
  updated: 'June 2026',
  attribution: `${chairman.fullName}, ${chairman.title}`,
  sections: [
    {
      paragraphs: [
        `Dear Friends and Professional Counterparties,`,
        `"${chairman.quote}"`,
      ],
    },
    {
      heading: 'A Deliberate Institutional Transition',
      paragraphs: foundingHistory.intro.split('\n\n'),
    },
    {
      heading: 'Our Stewardship Commitment',
      paragraphs: [
        foundingHistory.purpose.split('\n\n')[0],
        `${brand.name} operates under board-led governance with defined committees, investment policy discipline, and a formal relationship with the Ola Olabinjo Foundation. We believe wealth carries responsibility — to family, to community, and to generations yet unborn.`,
      ],
    },
    {
      heading: 'Looking Ahead',
      paragraphs: [
        foundingHistory.closing,
        `As we enter this new chapter, we remain guided by a simple conviction: ${familyMotto} We invite professional counterparties who share these values to engage with us through established channels, with the discretion and rigour this institution demands.`,
        `With warm regards,`,
        chairman.fullName,
        chairman.title,
      ],
    },
  ],
}
