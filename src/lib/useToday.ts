import { useEffect, useState } from 'react'
import { toIso } from './dates'

/** Today's date. It moves on at midnight, even if the app was left open. */
export function useToday(): string {
  const [today, setToday] = useState(() => toIso(new Date()))
  useEffect(() => {
    const check = () => setToday(toIso(new Date()))
    const timer = setInterval(check, 30_000)
    document.addEventListener('visibilitychange', check)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
  return today
}
