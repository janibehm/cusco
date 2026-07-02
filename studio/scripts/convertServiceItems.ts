import {getCliClient} from 'sanity/cli'
import {randomUUID} from 'node:crypto'

// Converts the Service Detail items on the Services (palvelut) page from plain
// strings into {label, description} objects, and fills in a brief description
// for each. Idempotent — skips items already converted. Run:
//
//   cd studio && npx sanity exec scripts/convertServiceItems.ts --with-user-token

const client = getCliClient({apiVersion: '2025-09-25'})

const key = () => randomUUID().replace(/-/g, '').slice(0, 12)

// label -> brief description (Finnish)
const DESCRIPTIONS: Record<string, string> = {
  'Brändi-identiteetti & logo':
    'Rakennamme tunnistettavan visuaalisen identiteetin ja logon, joka erottaa sinut kilpailijoista.',
  'Verkkosivun art direction':
    'Määrittelemme sivuston visuaalisen linjan – typografian, värit ja tunnelman – yhtenäiseksi kokonaisuudeksi.',
  'Sivuston rakenteen suunnittelu':
    'Suunnittelemme sivuston rakenteen niin, että kävijä löytää etsimänsä ja etenee kohti yhteydenottoa.',
  'UI-komponenttikirjasto':
    'Luomme uudelleenkäytettävät komponentit, jotka pitävät sivuston yhtenäisenä ja nopeana kehittää.',
  'Prototyyppaus & käyttäjätestit':
    'Testaamme suunnitelmat oikeilla käyttäjillä ennen toteutusta, jotta lopputulos toimii varmasti.',
  'Palveluiden esittely':
    'Kiteytämme palvelusi selkeäksi tarinaksi, jonka asiakas ymmärtää heti.',
  'Projektit ja referenssit':
    'Esittelemme työsi vakuuttavina case-tarinoina, jotka rakentavat luottamusta.',
  'Yritysesittely & tarinankerronta':
    'Kerromme yrityksesi tarinan tavalla, joka jää mieleen ja erottuu kilpailijoista.',
  Valokuvasessio:
    'Järjestämme ammattimaisen kuvauksen, joka antaa sivustolle aidon ja laadukkaan ilmeen.',
  'Kuvitukset ja graafiset elementit':
    'Suunnittelemme räätälöidyt kuvitukset ja grafiikat, jotka tuovat brändiin persoonaa.',
  'Next.js + React kehitys':
    'Rakennamme sivuston modernilla Next.js- ja React-teknologialla – nopea, turvallinen ja skaalautuva.',
  'Sanity & sisällönhallinta':
    'Saat helppokäyttöisen sisällönhallinnan, jolla päivität sivuston sisällöt itse ilman koodaamista.',
  'Vercel hosting & deploy':
    'Julkaisemme sivuston huippunopealle Vercel-alustalle automaattisilla päivityksillä.',
  Yhteydenottolomakkeet:
    'Toteutamme lomakkeet, jotka keräävät liidit ja ohjaavat viestit suoraan oikeaan paikkaan.',
  'Analytiikka, chatbotit, CRM':
    'Integroimme analytiikan, chatbotit ja CRM:n, jotta data ja asiakasviestintä kulkevat saumattomasti.',
  'Jatkuvat päivitykset & korjaukset':
    'Pidämme sivuston ajan tasalla ja korjaamme mahdolliset ongelmat nopeasti.',
  'Tietoturva & varmuuskopiot':
    'Huolehdimme tietoturvasta ja säännöllisistä varmuuskopioista, jotta sisältösi on aina turvassa.',
  'Suorituskyvyn valvonta':
    'Seuraamme sivuston nopeutta ja vakautta jatkuvasti ja puutumme heti poikkeamiin.',
  'Sisältöpäivitykset pyynnöstä':
    'Teemme sisältömuutokset puolestasi aina, kun tarvitset apua.',
  'Nopea tekninen tuki':
    'Saat nopean teknisen tuen, kun kysymyksiä tai ongelmia ilmenee.',
  'Kävijäseuranta & raportointi':
    'Seuraamme, miten kävijät käyttäytyvät sivustolla, ja raportoimme oleelliset havainnot selkeästi.',
  'Konversioseuranta & tavoitteet':
    'Mittaamme konversiot ja asetamme tavoitteet, jotta tiedämme mikä oikeasti tuottaa tulosta.',
  'A/B-testaus':
    'Testaamme eri versioita ja valitsemme datan perusteella parhaiten toimivan.',
  'Hakukoneoptimointi (SEO)':
    'Optimoimme sivuston hakukoneille, jotta oikeat asiakkaat löytävät sinut.',
  'Selkeät kuukausiraportit':
    'Toimitamme selkeät kuukausiraportit, joista näet edistymisen yhdellä silmäyksellä.',
  'CRM- & sähköposti-integraatiot':
    'Yhdistämme sivuston CRM- ja sähköpostijärjestelmiisi, jotta tieto liikkuu automaattisesti.',
  'Lomakkeiden & liidien automaatio':
    'Automatisoimme liidien käsittelyn, jotta yksikään yhteydenotto ei jää huomiotta.',
  'Tekoälypohjaiset chatbotit':
    'Rakennamme tekoälychatbotit, jotka palvelevat asiakkaita ympäri vuorokauden.',
  'Maksu- & varausjärjestelmät':
    'Toteutamme maksu- ja varausjärjestelmät, jotka toimivat luotettavasti ja sujuvasti.',
  'Työnkulkujen automatisointi':
    'Automatisoimme toistuvat työnkulut, jotta aikaa jää olennaiseen.',
}

type Service = {_key: string; items?: unknown[]}

async function run() {
  const page: {_id: string; blockKey?: string; services?: Service[]} | null = await client.fetch(
    `*[_type=="page" && slug.current=="palvelut" && language=="fi"][0]{
      _id,
      "blockKey": pageBuilder[_type=="serviceDetail"][0]._key,
      "services": pageBuilder[_type=="serviceDetail"][0].services[]{_key, items}
    }`,
  )

  if (!page?._id || !page.blockKey) {
    console.log('! Services serviceDetail block not found.')
    return
  }

  let tx = client.transaction()
  let converted = 0

  for (const service of page.services ?? []) {
    const items = service.items ?? []
    // Skip if already objects.
    if (items.every((it) => typeof it !== 'string')) continue

    const newItems = items.map((it) => {
      const label = typeof it === 'string' ? it : ((it as {label?: string}).label ?? '')
      return {
        _type: 'object',
        _key: key(),
        label,
        description: DESCRIPTIONS[label] ?? '',
      }
    })

    tx = tx.patch(page._id, (p) =>
      p.set({[`pageBuilder[_key=="${page.blockKey}"].services[_key=="${service._key}"].items`]: newItems}),
    )
    converted += newItems.length
  }

  if (converted === 0) {
    console.log('✓ Nothing to convert — items are already objects.')
    return
  }

  await tx.commit()
  console.log(`✓ Converted ${converted} service item(s) to objects with descriptions.`)
}

run().then(
  () => process.exit(0),
  (e) => {
    console.error(e.message)
    process.exit(1)
  },
)
