import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { addDays } from '../src/lib/dates'
import type { Day, DayReadings, Saint } from '../src/lib/types'

const read = <T>(name: string): T => JSON.parse(readFileSync(`public/data/${name}.json`, 'utf8'))
const calendar = read<Record<string, Day>>('calendar')
const saints = read<Record<string, Saint>>('saints')

const dates: string[] = []
for (let d = '2026-12-01'; d <= '2027-12-31'; d = addDays(d, 1)) dates.push(d)

describe('the calendar', () => {
  it('covers every date', () => {
    expect(Object.keys(calendar).sort()).toEqual(dates)
  })

  it('follows Canada', () => {
    expect(calendar['2027-05-09'].name).toMatch(/Ascension/)
    expect(calendar['2027-05-30'].name).toMatch(/Body and Blood/)
    expect(calendar['2027-07-26'].name).toMatch(/Ann/)
    expect(calendar['2027-09-26'].season).toBe('Ordinary Time')
    expect(calendar['2027-11-25'].name).not.toMatch(/Thanksgiving/)
  })

  it('puts the movable days on the right dates', () => {
    expect(calendar['2027-02-10'].name).toBe('Ash Wednesday')
    expect(calendar['2027-03-28'].name).toMatch(/Easter/)
    expect(calendar['2027-05-16'].name).toMatch(/Pentecost/)
    // 25 March is Holy Thursday, so the Annunciation waits until after the Easter octave.
    expect(calendar['2027-03-25']).toMatchObject({ moved: true, feature: 'thursday_of_the_lords_supper' })
    expect(calendar['2027-04-05']).toMatchObject({ id: 'annunciation_of_the_lord', feature: '03-25' })
  })

  it('only points at feasts that exist', () => {
    for (const day of Object.values(calendar)) if (day.feature) expect(saints).toHaveProperty([day.feature])
  })
})

describe('the saints', () => {
  it('has a complete entry for all 366 days', () => {
    expect(Object.keys(saints).filter((k) => /^\d\d-\d\d$/.test(k))).toHaveLength(366)
    for (const s of Object.values(saints)) {
      for (const text of [s.name, s.bio, s.reflection, s.prayer, s.verse.text, s.verse.cite]) {
        expect(text, s.key).toBeTruthy()
      }
      if (s.quote) expect(s.quote.source, s.key).toBeTruthy()
    }
  })
})

describe('the Mass readings', () => {
  it('follows the Canadian bishops’ calendar where it differs from the US', () => {
    const cites = (date: string) =>
      read<Record<string, DayReadings>>(`readings-${date.slice(0, 7)}`)[date].readings.map((r) => r.cite)
    expect(cites('2026-12-23')[0]).toBe('Malachi 3:1–4; 4:5–6')
    expect(cites('2027-05-06')).toEqual(['2 Timothy 4:1–5', 'Psalm 96:1–2a, 2b–3, 7–8a, 10', 'John 10:11–16'])
    expect(cites('2027-11-25')[0]).toBe('Daniel 6:11–28')
  })

  it('has a first reading, a psalm and a Gospel with text for every date', () => {
    for (const date of dates) {
      const { readings } = read<Record<string, DayReadings>>(`readings-${date.slice(0, 7)}`)[date]
      expect(readings.length, date).toBeGreaterThanOrEqual(3)
      expect(readings.at(-1)!.cite, date).toMatch(/^(Matthew|Mark|Luke|John) /)
      for (const r of readings) {
        expect(r.verses.length, `${date} ${r.cite}`).toBeGreaterThan(0)
        for (const v of r.verses) expect(v.t.trim(), `${date} ${r.cite}`).toBeTruthy()
      }
    }
  })
})
