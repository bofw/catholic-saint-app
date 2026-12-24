import { describe, expect, it } from 'vitest'
// @ts-expect-error The build scripts are plain JavaScript.
import { parseCitation, toWeb } from '../scripts/lib/citations.mjs'
import { addDays, isIso, monthDay } from '../src/lib/dates'
import { dayHash, parseRoute } from '../src/lib/route'
import { matches } from '../src/lib/text'
import type { Saint } from '../src/lib/types'

describe('dates', () => {
  it('crosses months, years and clock changes', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(addDays('2027-03-01', -1)).toBe('2027-02-28')
    expect(addDays('2027-03-14', 1)).toBe('2027-03-15')
    expect(addDays('2027-11-07', 1)).toBe('2027-11-08')
  })
  it('refuses dates that do not exist', () => {
    expect(isIso('2027-02-29')).toBe(false)
    expect(isIso('2028-02-29')).toBe(true)
  })
  it('names a leap day', () => expect(monthDay('02-29')).toBe('February 29'))
})

describe('addresses', () => {
  it('reads back what it writes', () => {
    const today = '2026-12-24'
    expect(parseRoute(dayHash('2026-12-25', 'readings', today))).toEqual({
      page: 'day', date: '2026-12-25', tab: 'readings',
    })
    expect(parseRoute(dayHash(today, 'readings', today))).toEqual({ page: 'day', tab: 'readings' })
    expect(parseRoute('')).toEqual({ page: 'day', tab: 'saint' })
    expect(parseRoute('#saint-ash.wednesday')).toEqual({ page: 'saint', key: 'ash_wednesday' })
  })
  it('opens today for a date that does not exist', () => {
    expect(parseRoute('#2027-02-30')).toEqual({ page: 'day', tab: 'saint' })
  })
})

describe('search', () => {
  const saint = { name: 'Saint André Bessette', facts: ['Religious'], bio: 'A doorman in Montreal.' } as Saint
  it('ignores accents and word order', () => {
    expect(matches(saint, 'montreal andre')).toBe(true)
    expect(matches(saint, 'andre rome')).toBe(false)
  })
})

describe('citations', () => {
  it('reads ranges across chapters', () => {
    expect(parseCitation('Acts 6:8-10; 7:54-59').book).toBe('ACT')
    expect(() => parseCitation('Nowhere 1:1')).toThrow()
  })
  it('moves psalm verses past the title', () => {
    expect(toWeb('PSA', 51, 3).flat()).toEqual(expect.arrayContaining([51, 1]))
    expect(toWeb('PSA', 23, 1).flat()).toEqual(expect.arrayContaining([23, 1]))
  })
})
