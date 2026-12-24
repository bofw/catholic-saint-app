import { Component, Suspense, useEffect, type ReactNode } from 'react'
import { AboutPage } from './components/AboutPage'
import { DayPage } from './components/DayPage'
import { PrayersPage } from './components/PrayersPage'
import { SaintsPage } from './components/SaintsPage'
import { SaintView } from './components/SaintView'
import { useSaints } from './lib/data'
import { monthDay } from './lib/dates'
import { useRoute, type Route } from './lib/route'
import { useToday } from './lib/useToday'

class LoadError extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="column page">
        <h1>This page didn’t load</h1>
        <p>Check your connection, then try again.</p>
        <button type="button" className="button" onClick={() => window.location.reload()}>
          Try again
        </button>
      </main>
    )
  }
}

function SaintPage({ saintKey }: { saintKey: string }) {
  const saint = useSaints()[saintKey]
  return (
    <main className="column page">
      <a className="back" href="#saints">
        All saints
      </a>
      {saint ? (
        <>
          {/^\d/.test(saintKey) && <p className="facts">{monthDay(saintKey)}</p>}
          <SaintView saint={saint} level="h1" />
        </>
      ) : (
        <h1>There’s no saint at this address</h1>
      )}
    </main>
  )
}

function Page({ route, today }: { route: Route; today: string }) {
  switch (route.page) {
    case 'saints':
      return <SaintsPage today={today} />
    case 'saint':
      return <SaintPage saintKey={route.key} />
    case 'prayers':
      return <PrayersPage today={today} />
    case 'about':
      return <AboutPage />
    default:
      return <DayPage date={route.date ?? today} tab={route.tab} today={today} />
  }
}

const MENU = [
  ['day', '#today', 'Today'],
  ['saints', '#saints', 'Saints'],
  ['prayers', '#prayers', 'Prayers'],
  ['about', '#about', 'About'],
]

export default function App() {
  const route = useRoute()
  const today = useToday()
  const place = JSON.stringify([route.page, 'tab' in route && route.tab, 'date' in route && route.date, 'key' in route && route.key])
  const section = route.page === 'saint' ? 'saints' : route.page

  useEffect(() => {
    // Braces matter: some browsers return a promise here, which React would take for a clean-up function.
    window.scrollTo(0, 0)
  }, [place])

  return (
    <>
      <LoadError key={place}>
        <Suspense fallback={<div className="loading" role="status">Loading…</div>}>
          <Page route={route} today={today} />
        </Suspense>
      </LoadError>
      <nav className="menu" aria-label="Main">
        {MENU.map(([page, href, label]) => (
          <a key={page} href={href} aria-current={section === page ? 'page' : undefined}>
            {label}
          </a>
        ))}
      </nav>
    </>
  )
}
