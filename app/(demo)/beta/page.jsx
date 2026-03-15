import { headers } from 'next/headers'
import { getPageData } from '../../demo-data'

export const metadata = {
  title: 'Beta',
  description:
    'Beta page for verifying sibling navigation behavior and checking when shared layout data does or does not rerun.',
  alternates: {
    canonical: '/beta',
  },
  openGraph: {
    title: 'Beta | Next.js Layout Fetch Demo',
    description:
      'Inspect the Beta route and compare page-level fetching with shared layout fetching in the Next.js App Router.',
    url: '/beta',
  },
  twitter: {
    title: 'Beta | Next.js Layout Fetch Demo',
    description:
      'Inspect the Beta route and compare page-level fetching with shared layout fetching in the Next.js App Router.',
  },
}

export default async function BetaPage() {
  headers()
  const pageData = await getPageData('beta')

  return (
    <section className="card">
      <h2>Beta</h2>
      <p>
        Navigating to this sibling route changes the page segment, while the
        shared layout UI stays mounted. The repro is that the shared metadata
        fetch still runs again on the server.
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
