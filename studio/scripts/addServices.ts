import {getCliClient} from 'sanity/cli'
const client = getCliClient({apiVersion: '2025-09-25'})
const BLOCK_KEY = 'servicesDetail'

const svc = (key: string, number: string, title: string, subtitle: string, heading: string, description: string, items: string[]) =>
  ({_key: key, _type: 'object', number, title, subtitle, heading, description, items})

const newServices = [
  svc('s4', '04', 'Ylläpito', 'Päivitykset · Turvallisuus · Tuki',
    'Valmis sivusto on vasta alku',
    'Verkkosivu ei ole kertaluontoinen projekti vaan elävä työkalu. Pidämme sivustosi nopeana, turvallisena ja ajan tasalla, jotta voit keskittyä omaan liiketoimintaasi.',
    ['Jatkuvat päivitykset & korjaukset', 'Tietoturva & varmuuskopiot', 'Suorituskyvyn valvonta', 'Sisältöpäivitykset pyynnöstä', 'Nopea tekninen tuki']),
  svc('s5', '05', 'Analytiikka', 'Data · Mittarit · Konversio',
    'Tiedä mikä toimii ja miksi',
    'Arvaaminen on kallista. Seuraamme, miten kävijät käyttäytyvät sivustollasi, ja muutamme datan konkreettisiksi parannuksiksi, jotka kasvattavat konversiota.',
    ['Kävijäseuranta & raportointi', 'Konversioseuranta & tavoitteet', 'A/B-testaus', 'Hakukoneoptimointi (SEO)', 'Selkeät kuukausiraportit']),
  svc('s6', '06', 'Automaatiot', 'Integraatiot · Työnkulut · AI',
    'Anna rutiinien hoitua itsestään',
    'Manuaalinen työ vie aikaa ja tuottaa virheitä. Automatisoimme toistuvat tehtävät ja yhdistämme järjestelmäsi keskenään, jotta tieto liikkuu ilman käsityötä.',
    ['CRM- & sähköposti-integraatiot', 'Lomakkeiden & liidien automaatio', 'Tekoälypohjaiset chatbotit', 'Maksu- & varausjärjestelmät', 'Työnkulkujen automatisointi']),
]

async function run() {
  const id = await client.fetch(`*[_type=="page" && slug.current=="services"][0]._id`)
  if (!id) throw new Error('Services page not found')
  await client
    .patch(id)
    .setIfMissing({[`pageBuilder[_key=="${BLOCK_KEY}"].services`]: []})
    .insert('after', `pageBuilder[_key=="${BLOCK_KEY}"].services[-1]`, newServices)
    .commit()
  console.log('✓ Added Ylläpito, Analytiikka, Automaatiot (04–06)')
}
run().then(() => process.exit(0), (e) => { console.error(e.message); process.exit(1) })
