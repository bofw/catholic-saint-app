import { MYSTERIES, MYSTERIES_BY_DAY, PRAYERS } from '../content/prayers'
import { format, fromIso } from '../lib/dates'

export function PrayersPage({ today }: { today: string }) {
  const mysteries = MYSTERIES_BY_DAY[fromIso(today).getDay()]
  return (
    <main className="column page">
      <h1>Prayers</h1>
      <section className="rosary">
        <h2>The rosary for {format(today, { weekday: 'long' })}</h2>
        <p>The {mysteries} Mysteries. Pray an Our Father, ten Hail Marys and a Glory Be for each.</p>
        <ol>
          {MYSTERIES[mysteries].map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ol>
      </section>
      {PRAYERS.map((p) => (
        <details key={p.id} name="prayer">
          <summary>
            <span>{p.title}</span>
            {p.when && <small>{p.when}</small>}
          </summary>
          <p className="text lines">{p.text}</p>
        </details>
      ))}
    </main>
  )
}
