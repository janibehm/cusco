import PageBuilderPage from '@/app/components/PageBuilder'
import {getPageQuery} from '@/sanity/lib/queries'
import {sanityFetch} from '@/sanity/lib/live'
import {GetPageQueryResult} from '@/sanity.types'

export default async function Page() {
  const {data: page} = await sanityFetch({
    query: getPageQuery,
    params: {slug: 'home'},
  })

  return (
    <>
      {page?._id ? (
        <PageBuilderPage page={page as GetPageQueryResult} />
      ) : (
        <div className="container py-20 text-center">
          <h2 className="text-2xl">Etusivua ei löytynyt</h2>
          <p className="mt-2 text-gray-600">
            Luo Sanity Studiossa sivu slugilla &ldquo;home&rdquo; aloittaaksesi.
          </p>
        </div>
      )}
    </>
  )
}
