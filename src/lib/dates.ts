/** Dates are "YYYY-MM-DD" strings in the reader's own time zone. */
export function toIso(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function fromIso(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(iso: string, days: number): string {
  const date = fromIso(iso)
  date.setDate(date.getDate() + days)
  return toIso(date)
}

export function isIso(text: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && toIso(fromIso(text)) === text
}

export function format(iso: string, options: Intl.DateTimeFormatOptions): string {
  return fromIso(iso).toLocaleDateString('en-CA', options)
}

/** "12-24" as "December 24". */
export function monthDay(key: string): string {
  // A leap year, so that 29 February exists.
  return fromIso(`2028-${key}`).toLocaleDateString('en-CA', { day: 'numeric', month: 'long' })
}
