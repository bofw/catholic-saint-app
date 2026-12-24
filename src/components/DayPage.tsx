import { useCalendar, useSaints } from '../lib/data'
import { addDays, format } from '../lib/dates'
import { dayHash, type Tab } from '../lib/route'
import { ReadingsView } from './ReadingsView'
import { RoseWindow } from './RoseWindow'
import { SaintView } from './SaintView'

const Arrow = ({ back }: { back?: boolean }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <path d={back ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} fill="none" stroke="currentColor" strokeWidth="2.4" />
  </svg>
)

export function DayPage({ date, tab, today }: { date: string; tab: Tab; today: string }) {
  const day = useCalendar()[date]
  const saints = useSaints()
  const feast = day?.feature ? saints[day.feature] : undefined
  const saint = day?.moved ? undefined : saints[date.slice(5)]
  const colour = day?.colour ?? 'green'
  const season = day?.season ?? 'Ordinary Time'
  const link = (d: string, t: Tab = tab) => dayHash(d, t, today)

  return (
    <div data-colour={colour}>
      <header className="hero">
        <div className="hero-inner">
          <RoseWindow colour={colour} season={season} />
          <div className="hero-text">
            <nav className="days" aria-label="Day">
              <a href={link(addDays(date, -1))} aria-label="Previous day">
                <Arrow back />
              </a>
              <a href={link(addDays(date, 1))} aria-label="Next day">
                <Arrow />
              </a>
              {date !== today && (
                <a className="to-today" href={link(today)}>
                  Today
                </a>
              )}
            </nav>
            <h1>
              {format(date, { weekday: 'long' })}
              <br />
              {format(date, { month: 'long', day: 'numeric' })}
              {date.slice(0, 4) !== today.slice(0, 4) && `, ${date.slice(0, 4)}`}
            </h1>
            {day && (
              <p className="celebration">
                {day.name}
                {day.rank && !/Weekday|Sunday/.test(day.rank) && <span>{day.rank}</span>}
              </p>
            )}
          </div>
        </div>
      </header>

      <nav className="tabs" aria-label="Show">
        <a href={link(date, 'saint')} aria-current={tab === 'saint' ? 'page' : undefined}>
          Saint of the day
        </a>
        <a href={link(date, 'readings')} aria-current={tab === 'readings' ? 'page' : undefined}>
          Mass readings
        </a>
      </nav>

      <main className="column">
        {tab === 'readings' ? (
          day ? (
            <ReadingsView date={date} today={today} />
          ) : (
            <p className="note">The Mass readings for this date aren’t in the app yet. They run from December 2026 to December 2027.</p>
          )
        ) : (
          <>
            {feast && <SaintView saint={feast} />}
            {saint && <SaintView saint={saint} />}
            {day && day.others.length > 0 && (
              <p className="note">
                Also on this day in Canada: {day.others.map((c) => c.name).join('; ')}.
              </p>
            )}
          </>
        )}
      </main>
    </div>
  )
}
