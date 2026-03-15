import './globals.css'
import { getSharedLayoutData } from './demo-data'
import { headers } from 'next/headers'

export async function generateMetadata() {
  headers()
  const sharedLayoutData = await getSharedLayoutData()
  const sharedSummary = `Shared layout fetch #${sharedLayoutData.count} at ${sharedLayoutData.fetchedAt}.`

  return {
    metadataBase: new URL('http://localhost:3000'),
    title: {
      default: 'Next.js Layout Fetch Demo',
      template: '%s | Next.js Layout Fetch Demo',
    },
    description: `${sharedSummary} This root metadata is generated from the same data fetch used by the shared layout.`,
    keywords: [
      'Next.js',
      'App Router',
      'layout',
      'data fetch',
      'SEO',
      'route navigation',
    ],
    alternates: {
      canonical: '/alpha',
    },
    openGraph: {
      title: 'Next.js Layout Fetch Demo',
      description: `${sharedSummary} Verify how shared layout data fetching behaves when navigating between sibling routes in the App Router.`,
      url: '/alpha',
      siteName: 'Next.js Layout Fetch Demo',
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Next.js Layout Fetch Demo',
      description: `${sharedSummary} Root metadata and the shared layout body read from the same cached payload.`,
    },
    robots: {
      index: true,
      follow: true,
    },
    category: 'technology',
    other: {
      'demo-shared-layout-count': String(sharedLayoutData.count),
      'demo-shared-layout-token': sharedLayoutData.token,
      'demo-shared-layout-fetched-at': sharedLayoutData.fetchedAt,
    },
  }
}

export default async function RootLayout({ children }) {
  const sharedLayoutData = await getSharedLayoutData()

  return (
    <html
      lang="en"
      data-shared-layout-count={String(sharedLayoutData.count)}
      data-shared-layout-token={sharedLayoutData.token}
    >
      <body data-shared-layout-fetched-at={sharedLayoutData.fetchedAt}>
        {children}
      </body>
    </html>
  )
}
