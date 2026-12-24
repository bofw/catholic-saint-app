import { useSyncExternalStore } from 'react'
import { isIso } from './dates'

export type Tab = 'saint' | 'readings'
export type Route =
  | { page: 'day'; date?: string; tab: Tab }
  | { page: 'saint'; key: string }
  | { page: 'saints' | 'prayers' | 'about' }

/** Reads addresses such as #2026-12-25, #2026-12-25-readings, #readings, #saint-12-25 and #saints. */
export function parseRoute(hash: string): Route {
  const name = hash.replace(/^#/, '')
  if (name === 'saints' || name === 'prayers' || name === 'about') return { page: name }
  if (name.startsWith('saint-')) return { page: 'saint', key: name.slice(6).replaceAll('.', '_') }
  const tab: Tab = name.endsWith('readings') ? 'readings' : 'saint'
  const date = name.slice(0, 10)
  return { page: 'day', tab, ...(isIso(date) && { date }) }
}

/** The address of a day. Today's has no date in it, so a bookmark stays current. */
export function dayHash(date: string, tab: Tab, today: string): string {
  if (date === today) return tab === 'readings' ? '#readings' : '#today'
  return tab === 'readings' ? `#${date}-readings` : `#${date}`
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export function useRoute(): Route {
  return parseRoute(useSyncExternalStore(subscribe, () => window.location.hash))
}
