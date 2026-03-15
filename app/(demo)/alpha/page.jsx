import { headers } from 'next/headers'
import { getPageData } from '../../demo-data'

export const metadata = {
  title: 'Alpha',
  description:
    'Alpha page for verifying that page-level data can rerun while shared layout data remains stable during sibling route navigation.',
  alternates: {
    canonical: '/alpha',
  },
  openGraph: {
    title: 'Alpha | Next.js Layout Fetch Demo',
    description:
      'Inspect the Alpha route and compare page-level fetching with shared layout fetching in the Next.js App Router.',
    url: '/alpha',
  },
  twitter: {
    title: 'Alpha | Next.js Layout Fetch Demo',
    description:
      'Inspect the Alpha route and compare page-level fetching with shared layout fetching in the Next.js App Router.',
  },
}

export default async function AlphaPage() {
  headers()
  const pageData = await getPageData('alpha')

  return (
    <section className="card">
      <h2>Alpha</h2>
      <p>
        This page fetch runs on the server for the active page segment. Compare
        it with the shared layout fetch and the root metadata fetch.
      </p>
      <div className="facts">
        <div className="fact">
          <strong>Page fetch count</strong>
          <div className="code">{pageData.count}</div>
        </div>
        <div className="fact">
          <strong>Page fetched at</strong>
          <div className="code">{pageData.fetchedAt}</div>
        </div>
        <div className="fact">
          <strong>Page token</strong>
          <div className="code">{pageData.token}</div>
        </div>
      </div>
    </section>
  )
}
