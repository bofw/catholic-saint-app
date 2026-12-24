import { Fragment } from 'react'
import { useReadings } from '../lib/data'
import type { Reading } from '../lib/types'

function Verses({ reading }: { reading: Reading }) {
  return (
    <p className={/Psalm|Canticle/.test(reading.label) ? 'text psalm' : 'text'}>
      {reading.verses.map((verse, i) => {
        const previous = reading.verses[i - 1]
        // Mark the places where the reading skips verses.
        const gap = previous && !(verse.c === previous.c ? verse.v === previous.v + 1 : verse.v === 1)
        return (
          <Fragment key={`${verse.c}:${verse.v}`}>
            {gap && <span className="gap" />}
            <sup>{!previous || verse.c !== previous.c ? `${verse.c}:${verse.v}` : verse.v}</sup>
            {verse.t}
            {verse.t.includes('\n') || /Psalm|Canticle/.test(reading.label) ? '\n' : ' '}
          </Fragment>
        )
      })}
    </p>
  )
}

/** Days when the readings at your Mass may well be others. */
const CHOICES: Record<string, string> = {
  '12-24': 'These are for the morning Mass. The Christmas Mass this evening has its own readings.',
  '12-25': 'Christmas has readings for four Masses: the vigil, the night, dawn and the day. These are for the day.',
  '11-02': 'Other readings may be chosen for All Souls’ Day, so your parish may use different ones.',
}

export function ReadingsView({ date }: { date: string }) {
  const day = useReadings(date)
  const choice = CHOICES[date.slice(5)]
  return (
    <div className="readings">
      {choice && <p className="choice">{choice}</p>}
      <nav className="citations" aria-label="Readings">
        {day.readings.map((r, i) => (
          <button
            key={r.label}
            type="button"
            onClick={() => document.getElementById(`reading-${i}`)?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span>{r.label}</span> {r.cite}
          </button>
        ))}
      </nav>
      {day.readings.map((r, i) => (
        <section key={r.label} id={`reading-${i}`}>
          <h2>{r.label}</h2>
          <p className="facts">
            {r.cite}
            {r.shorter && `, or the shorter form ${r.shorter}`}
          </p>
          <Verses reading={r} />
        </section>
      ))}
      <p className="note">
        These are the day’s readings in the World English Bible, British Edition. The wording at Mass will be different,
        because Canada’s Lectionary is under copyright. Verse numbers can differ slightly too.
        {day.link && (
          <>
            {' '}
            <a href={day.link} target="_blank" rel="noreferrer">
              See the US Lectionary’s wording at usccb.org
            </a>
            .
          </>
        )}
      </p>
    </div>
  )
}
