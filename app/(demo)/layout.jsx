import Link from 'next/link'
import { getSharedLayoutData } from '../demo-data'
import { RefreshButton } from '../refresh-button'
import { headers } from 'next/headers'

const links = [
  { href: '/alpha', label: 'Page Alpha' },
  { href: '/beta', label: 'Page Beta' },
]

export default async function DemoLayout({ children }) {
  headers()
  const layoutData = await getSharedLayoutData()

  return (
    <main className="shell">
      <p className="eyebrow">Shared Layout Fetch</p>
      <h1 className="title">
        Shared layout UI is preserved, but shared metadata fetch still reruns.
      </h1>
      <p className="lede">
        This demo separates the shared layout data fetch from the page-level
        data fetch. When you navigate between Alpha and Beta, the shared layout
        UI is preserved, but the root metadata still re-evaluates the same
        shared fetch and triggers a new server-side call.
      </p>

      <section className="grid">
        <div className="card">
          <h2>Reproduction</h2>
          <div className="row">
            {links.map((link) => (
              <Link className="navLink" href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
            <RefreshButton />
          </div>

          <div className="facts">
            <div className="fact">
              <strong>Shared layout fetch count</strong>
              <div className="code">{layoutData.count}</div>
            </div>
            <div className="fact">
              <strong>Shared layout fetched at</strong>
              <div className="code">{layoutData.fetchedAt}</div>
            </div>
            <div className="fact">
              <strong>Shared layout token</strong>
              <div className="code">{layoutData.token}</div>
            </div>
          </div>

          <ul className="hint">
            <li>Open `/alpha` and note the shared layout count and token.</li>
            <li>Navigate to `/beta` using the in-app link.</li>
            <li>
              The shared layout UI remains visible, but the terminal logs a new
              `[shared-layout] fetch` because `generateMetadata()` runs again.
            </li>
            <li>
              View page source or inspect `head` to see the `demo-shared-layout-*`
              meta tags generated from the same shared fetch.
            </li>
            <li>
              Click `router.refresh()` to force a full refresh and compare the
              behavior.
            </li>
          </ul>
        </div>

        {children}
      </section>
    </main>
  )
}
