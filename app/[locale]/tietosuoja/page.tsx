import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {setRequestLocale} from 'next-intl/server'

import LegalPage, {type LegalSection} from '@/app/components/LegalPage'

const UPDATED_AT = '25.9.2026'

export const metadata: Metadata = {
  title: 'Tietosuojaseloste — Cusco',
  description:
    'Miten Cusco käsittelee henkilötietoja verkkosivustollaan: mitä kerätään, mihin tietoja käytetään ja mitkä oikeudet sinulla on.',
  alternates: {canonical: '/tietosuoja', languages: {en: '/en/privacy'}},
}

const sections: LegalSection[] = [
  {
    heading: 'Rekisterinpitäjä',
    body: [
      'Cusco, Helsinki. Yhteydenotot tietosuoja-asioissa: studio@cusco.fi.',
      'Vastaamme tietosuojaa koskeviin pyyntöihin viimeistään kuukauden kuluessa.',
    ],
  },
  {
    heading: 'Mitä tietoja keräämme',
    body: ['Keräämme vain tietoja, jotka annat itse tai jotka syntyvät sivuston käytöstä.'],
    items: [
      'Yhteydenottolomake ja chat: nimi, sähköpostiosoite ja viestisi sisältö.',
      'Chat-keskustelu: keskustelun viestit sekä sivun osoite, jolta chat avattiin.',
      'Kävijätilastot: anonymisoitu käyttötieto, kuten sivunäytöt ja viittaava sivusto.',
    ],
  },
  {
    heading: 'Mihin tietoja käytetään',
    items: [
      'Yhteydenottoihin vastaaminen ja tarjousten laatiminen.',
      'Chat-vastausten muodostaminen ja palvelun laadun seuranta.',
      'Sivuston toiminnan ja sisällön kehittäminen tilastojen perusteella.',
    ],
    body: [
      'Emme myy tietoja emmekä käytä niitä profilointiin tai automaattiseen päätöksentekoon.',
    ],
  },
  {
    heading: 'Käsittelyn oikeusperuste',
    body: [
      'Yhteydenottojen käsittely perustuu oikeutettuun etuumme vastata meille lähetettyihin viesteihin sekä sopimuksen valmisteluun, kun pyydät tarjousta.',
      'Kävijätilastot kerätään oikeutetun edun perusteella anonymisoituna.',
    ],
  },
  {
    heading: 'Palvelut, joita käytämme',
    body: ['Tietoja käsitellään seuraavissa palveluissa osana normaalia toimintaamme.'],
    items: [
      'Google Workspace ja Google Sheets — yhteydenottojen tallennus ja käsittely.',
      'HubSpot — asiakkuudenhallinta, kun yhteydenotto koskee projektia.',
      'OpenAI — chat-vastausten muodostaminen. Keskustelun sisältö välitetään palvelulle vastausta varten.',
      'Vercel — sivuston tekninen ylläpito ja jakelu.',
      'Sanity — sisällönhallinta. Ei sisällä kävijöiden henkilötietoja.',
      'Matomo — kävijätilastot yksityisyyttä kunnioittavalla asetuksella.',
    ],
  },
  {
    heading: 'Säilytysaika',
    body: [
      'Säilytämme yhteydenottoja niin kauan kuin asian hoitaminen edellyttää, enintään kaksi vuotta viimeisimmästä yhteydenotosta. Asiakassuhteeseen johtaneet tiedot säilytetään asiakkuuden ajan ja kirjanpitolain edellyttämän ajan.',
      'Chat-keskustelut säilyvät selaimesi istunnon ajan. Yhteydenottopyynnön yhteydessä lähetetty keskustelu säilytetään yhteydenoton osana.',
    ],
  },
  {
    heading: 'Evästeet',
    body: [
      'Sivusto käyttää vain toiminnan kannalta välttämätöntä selaintallennusta, kuten kielivalinnan ja chat-istunnon muistamista. Emme käytä mainosevästeitä emmekä seuraa kävijöitä sivustojen välillä.',
    ],
  },
  {
    heading: 'Oikeutesi',
    items: [
      'Oikeus tarkastaa, mitä tietoja sinusta on tallennettu.',
      'Oikeus pyytää virheellisen tiedon oikaisua.',
      'Oikeus pyytää tietojesi poistamista.',
      'Oikeus vastustaa käsittelyä ja pyytää sen rajoittamista.',
      'Oikeus tehdä valitus tietosuojavaltuutetun toimistolle.',
    ],
    body: ['Pyynnöt osoitetaan sähköpostitse osoitteeseen studio@cusco.fi.'],
  },
  {
    heading: 'Muutokset tähän selosteeseen',
    body: [
      'Päivitämme selostetta, kun palvelumme tai käyttämämme työkalut muuttuvat. Sivun yläreunassa näkyy viimeisin päivityspäivä.',
    ],
  },
]

export function generateStaticParams() {
  // Suomenkielinen polku olemassa vain fi-lokaalissa; /en/tietosuoja ei ole reitti.
  return [{locale: 'fi'}]
}

export default async function TietosuojaPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params
  if (locale !== 'fi') notFound()
  setRequestLocale(locale)

  return (
    <LegalPage
      title="Tietosuojaseloste"
      updatedLabel="Päivitetty"
      updatedAt={UPDATED_AT}
      intro="Tämä seloste kertoo, mitä henkilötietoja keräämme cusco.fi-sivustolla, mihin niitä käytetään ja miten voit vaikuttaa tietojesi käsittelyyn."
      sections={sections}
    />
  )
}
