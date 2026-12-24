import type { Saint } from '../lib/types'
import { toggleSaved, useSaved } from '../lib/saved'
import { curly } from '../lib/text'
import { ShareButton } from './ShareButton'

export function SaintView({ saint, level: Heading = 'h2' }: { saint: Saint; level?: 'h1' | 'h2' }) {
  const saved = useSaved().includes(saint.key)
  const name = curly(saint.name)
  return (
    <article className="saint">
      <header>
        <Heading>{name}</Heading>
        {saint.facts.length > 0 && <p className="facts">{saint.facts.map(curly).join(', ')}</p>}
      </header>
      <p className="life">{curly(saint.bio)}</p>

      <section className="reflection">
        <h3>Reflect</h3>
        <p>{curly(saint.reflection)}</p>
      </section>

      <section className="prayer">
        <h3>Pray</h3>
        <p>{curly(saint.prayer)}</p>
      </section>

      <blockquote className="verse">
        <p>{saint.verse.text}</p>
        <cite>{saint.verse.cite}</cite>
      </blockquote>

      {saint.quote && (
        <blockquote className="verse">
          <p>“{curly(saint.quote.text)}”</p>
          <cite>{curly(saint.quote.source)}</cite>
        </blockquote>
      )}

      <div className="actions">
        <button type="button" className="button" aria-pressed={saved} onClick={() => toggleSaved(saint.key)}>
          {saved ? 'Saved' : 'Save'}
        </button>
        <ShareButton
          title={name}
          text={`${name}\n\n${curly(saint.reflection)}\n\n${curly(saint.prayer)}`}
          hash={`#saint-${saint.key.replaceAll('_', '.')}`}
        />
      </div>
    </article>
  )
}
