import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {setRequestLocale} from 'next-intl/server'

import LegalPage, {type LegalSection} from '@/app/components/LegalPage'

const UPDATED_AT = '25 September 2026'

export const metadata: Metadata = {
  title: 'Privacy Policy — Cusco',
  description:
    'How Cusco handles personal data on its website: what is collected, what it is used for, and the rights you have.',
  alternates: {canonical: '/en/privacy', languages: {fi: '/tietosuoja'}},
}

const sections: LegalSection[] = [
  {
    heading: 'Data controller',
    body: [
      'Cusco, Helsinki, Finland. For privacy matters, contact studio@cusco.fi.',
      'We respond to privacy requests within one month at the latest.',
    ],
  },
  {
    heading: 'What we collect',
    body: ['We only collect data you provide yourself or that arises from using the site.'],
    items: [
      'Contact form and chat: your name, email address and the content of your message.',
      'Chat conversation: the messages exchanged and the address of the page where the chat was opened.',
      'Site statistics: anonymised usage data such as page views and referring site.',
    ],
  },
  {
    heading: 'What we use it for',
    items: [
      'Responding to enquiries and preparing proposals.',
      'Generating chat responses and monitoring service quality.',
      'Improving the site and its content based on statistics.',
    ],
    body: ['We do not sell data, and we do not use it for profiling or automated decision-making.'],
  },
  {
    heading: 'Legal basis',
    body: [
      'Handling enquiries is based on our legitimate interest in replying to messages sent to us, and on steps taken prior to entering into a contract when you request a proposal.',
      'Site statistics are collected on the basis of legitimate interest, in anonymised form.',
    ],
  },
  {
    heading: 'Services we use',
    body: ['Data is processed in the following services as part of our normal operations.'],
    items: [
      'Google Workspace and Google Sheets — storing and handling enquiries.',
      'HubSpot — customer relationship management when an enquiry concerns a project.',
      'OpenAI — generating chat responses. Conversation content is sent to the service to produce a reply.',
      'Vercel — hosting and delivery of the site.',
      'Sanity — content management. Contains no visitor personal data.',
      'Matomo — site statistics with privacy-respecting settings.',
    ],
  },
  {
    heading: 'Retention',
    body: [
      'We keep enquiries for as long as handling the matter requires, and at most two years from the most recent contact. Data leading to a client relationship is kept for the duration of that relationship and for the period required by accounting legislation.',
      'Chat conversations persist for the duration of your browser session. A conversation sent with a contact request is retained as part of that request.',
    ],
  },
  {
    heading: 'Cookies',
    body: [
      'The site uses only browser storage that is necessary for it to work, such as remembering your language choice and chat session. We do not use advertising cookies and we do not track visitors across sites.',
    ],
  },
  {
    heading: 'Your rights',
    items: [
      'The right to access the data stored about you.',
      'The right to have inaccurate data corrected.',
      'The right to request erasure of your data.',
      'The right to object to processing and to request its restriction.',
      'The right to lodge a complaint with the Finnish Data Protection Ombudsman.',
    ],
    body: ['Requests can be sent by email to studio@cusco.fi.'],
  },
  {
    heading: 'Changes to this policy',
    body: [
      'We update this policy when our services or the tools we use change. The date at the top of the page shows the most recent update.',
    ],
  },
]

export function generateStaticParams() {
  // English-only path; /privacy is not routed under the Finnish root.
  return [{locale: 'en'}]
}

export default async function PrivacyPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params
  if (locale !== 'en') notFound()
  setRequestLocale(locale)

  return (
    <LegalPage
      title="Privacy Policy"
      updatedLabel="Updated"
      updatedAt={UPDATED_AT}
      intro="This policy explains what personal data we collect on cusco.fi, what we use it for, and how you can control the way your data is handled."
      sections={sections}
    />
  )
}
