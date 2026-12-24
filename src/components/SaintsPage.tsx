import { useState } from 'react'
import { useSaints } from '../lib/data'
import { monthDay } from '../lib/dates'
import { useSaved } from '../lib/saved'
import { curly, matches } from '../lib/text'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export function SaintsPage({ today }: { today: string }) {
  const saints = Object.values(useSaints())
  const saved = useSaved()
  const [query, setQuery] = useState('')
  const [show, setShow] = useState(() => today.slice(5, 7))

  const found = query.trim()
    ? saints.filter((s) => matches(s, query.trim()))
    : show === 'saved'
      ? saints.filter((s) => saved.includes(s.key))
      : show === 'movable'
        ? saints.filter((s) => !/^\d/.test(s.key))
        : saints.filter((s) => s.key.startsWith(`${show}-`))

  const choice = (value: string, label: string) => (
    <button
      key={value}
      type="button"
      aria-pressed={!query.trim() && show === value}
      onClick={() => {
        setQuery('')
        setShow(value)
      }}
    >
      {label}
    </button>
  )

  return (
    <main className="column page">
      <h1>Saints and feasts</h1>
      <input
        id="saint-search"
        type="search"
        aria-label="Search the saints"
        placeholder="Try “Quebec”, “nurse” or “Teresa”"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="choices">
        {MONTHS.map((m, i) => choice(String(i + 1).padStart(2, '0'), m))}
        {choice('movable', 'Movable feasts')}
        {choice('saved', 'Saved')}
      </div>
      {found.length === 0 && (
        <p className="note">
          {query.trim()
            ? 'No saint matches that. Try a place, a kind of work or part of a name.'
            : 'You haven’t saved any saints yet. Use Save under a saint’s story to keep it here.'}
        </p>
      )}
      <ul className="list">
        {found.map((s) => (
          <li key={s.key}>
            <a href={`#saint-${s.key.replaceAll('_', '.')}`}>
              <span>{curly(s.name)}</span>
              <small>{/^\d/.test(s.key) ? monthDay(s.key) : 'Date changes each year'}</small>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
