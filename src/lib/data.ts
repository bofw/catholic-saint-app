import { use } from 'react'
import type { Day, DayReadings, Saint } from './types'

const cache = new Map<string, Promise<unknown>>()

function load<T>(name: string): Promise<T> {
  let promise = cache.get(name) as Promise<T> | undefined
  if (!promise) {
    promise = fetch(`./data/${name}.json`).then((res) => {
      if (!res.ok) throw new Error(`${res.status} for ${name}`)
      return res.json() as Promise<T>
    })
    // Let a failed download be tried again.
    promise.catch(() => cache.delete(name))
    cache.set(name, promise)
  }
  return promise
}

export const useCalendar = () => use(load<Record<string, Day>>('calendar'))
export const useSaints = () => use(load<Record<string, Saint>>('saints'))
export const useReadings = (date: string) =>
  use(load<Record<string, DayReadings>>(`readings-${date.slice(0, 7)}`))[date]
