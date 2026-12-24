import { useSyncExternalStore } from 'react'

const KEY = 'saint-daily-saved'
const listeners = new Set<() => void>()
let saved = read()

function read(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(value) ? value.filter((k) => typeof k === 'string') : []
  } catch {
    return []
  }
}

export function toggleSaved(key: string) {
  saved = saved.includes(key) ? saved.filter((k) => k !== key) : [...saved, key]
  try {
    localStorage.setItem(KEY, JSON.stringify(saved))
  } catch {
    // Storage can be turned off. The choice then lasts until the page closes.
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Keys of the saints this reader has saved, kept only on this device. */
export const useSaved = () => useSyncExternalStore(subscribe, () => saved)
