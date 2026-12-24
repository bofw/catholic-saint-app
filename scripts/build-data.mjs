// Builds the JSON the app loads from public/data.
//
//   npm run data              Canadian calendar (the default)
//   CALENDAR=us npm run data  United States calendar
//
// The output is committed, so the app itself builds without network access.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { parseUsfx } from './lib/bible.mjs'
import { lookUp } from './lib/citations.mjs'
import { parseSaints } from './lib/saints.mjs'
import { CANADA, FIXES, SPELLING, WEB_VERSES } from './data/corrections.mjs'

const require = createRequire(import.meta.url)
const { Romcal } = require('romcal')

const US = process.env.CALENDAR === 'us'
const FIRST_DAY = '2026-12-01'
const LAST_DAY = '2027-12-31'
const BIBLE_URL =
  'https://raw.githubusercontent.com/seven1m/open-bibles/3c3298f0e12b14f279c3080851e07745d8403d0a/eng-gb-webbe.usfx.xml'
const BIBLE_CACHE = '.cache/eng-gb-webbe.usfx.xml'
const OUT = 'public/data'

// ---------------------------------------------------------------- the calendar

const CIVIC = new Set(['canada_day', 'labour_day', 'labor_day', 'thanksgiving_day', 'remembrance_day'])
const NAMES = {
  'Holy Saturday/Easter Vigil': 'Holy Saturday',
  'Friday of the Passion of the Lord': 'Good Friday of the Passion of the Lord',
  'Labor Day': 'Labour Day',
  'Saint Mary of the Incarnation Marie Guyart, Religious':
    'Saint Marie of the Incarnation (Marie Guyart), Religious',
  'Saint Teresa Benedicta of the Cross Stein, Virgin and Martyr':
    'Saint Teresa Benedicta of the Cross (Edith Stein), Virgin and Martyr',
}
const RANKS = {
  SOLEMNITY: 'Solemnity',
  FEAST: 'Feast',
  MEMORIAL: 'Memorial',
  OPTIONAL_MEMORIAL: 'Optional memorial',
  SUNDAY: 'Sunday',
  WEEKDAY: 'Weekday',
}
const SEASONS = {
  ADVENT: 'Advent',
  CHRISTMAS_TIME: 'Christmas',
  ORDINARY_TIME: 'Ordinary Time',
  LENT: 'Lent',
  PASCHAL_TRIDUUM: 'Triduum',
  EASTER_TIME: 'Easter',
}

function rankOf(c, season) {
  if (CIVIC.has(c.id)) return ''
  if (/all_the_faithful_departed/.test(c.id)) return 'Commemoration'
  if (c.rank === 'WEEKDAY' && (season === 'Triduum' || c.id === 'ash_wednesday')) return ''
  return RANKS[c.rank]
}

function celebrationName(c) {
  // romcal calls the last days of Advent "December 24".
  const date = c.name.match(/^(December|January) (\d+)$/)
  if (date) return `Weekday of ${date[1] === 'December' ? 'Advent' : 'Christmas Time'}`
  return NAMES[c.name] ?? c.name
}

async function calendar() {
  const localizedCalendar = US
    ? require('@romcal/calendar.united-states').UnitedStates_En
    : require('@romcal/calendar.canada').Canada_En
  const romcal = new Romcal({ localizedCalendar, scope: 'gregorian' })
  const days = {}
  for (let year = +FIRST_DAY.slice(0, 4); year <= +LAST_DAY.slice(0, 4); year++) {
    for (const [date, all] of Object.entries(await romcal.generateCalendar(year))) {
      if (date < FIRST_DAY || date > LAST_DAY) continue
      let list = all.filter((c) => !/^The Dedication of Consecrated Churches/.test(c.name))
      // Holy Thursday's evening Mass begins the Triduum, and is the one people attend.
      if (list.some((c) => c.id === 'thursday_of_the_lords_supper')) {
        list = list.filter((c) => c.id === 'thursday_of_the_lords_supper')
      }
      const [main, ...others] = list
      const season = SEASONS[main.seasons[0]]
      days[date] = {
        id: main.id,
        name: celebrationName(main),
        rank: rankOf(main, season),
        season,
        colour: (main.colors[0] ?? 'PURPLE').toLowerCase(),
        others: others.map((c) => ({ id: c.id, name: celebrationName(c), rank: rankOf(c, season) })),
      }
    }
  }
  return days
}

// ---------------------------------------------------------------- the readings

const LABELS = ['First reading', 'Psalm', 'Second reading', 'Gospel']

function readings(date, citations, bible) {
  const row = (!US && CANADA[date]) || FIXES[date] || citations[date]
  if (!row) throw new Error(`No readings for ${date}`)
  return row.flatMap((raw, i) => {
    if (!raw) return []
    const clean = SPELLING[raw] ?? raw.trim().replace(/\.$/, '')
    // "5:21-43 or 5:21-24, 35b-43": show the long form and mention the short one.
    const [cite, shorter] = clean.split(' or ')
    const verses = lookUp(bible, WEB_VERSES[cite] ?? cite)
    // Responsorial texts from other books ("Luke 1:46-47") are canticles.
    const label = i === 1 && !cite.startsWith('Psalm') ? 'Canticle' : LABELS[i]
    return [{ label, cite: cite.replace(/-+/g, '–'), ...(shorter && { shorter: shorter.replace(/-/g, '–') }), verses }]
  })
}

/** The US bishops' page for the day, or nothing if Canada reads something else. */
function officialLink(date) {
  if (!US && CANADA[date]) return undefined
  const [y, m, d] = date.split('-')
  return `https://bible.usccb.org/bible/readings/${m}${d}${y.slice(2)}.cfm`
}

// ---------------------------------------------------------------- the saints

/** Closes quotation marks that a short extract leaves open, and trims a trailing comma. */
function tidy(text) {
  let t = text.replace(/[,;:]$/, '…')
  const open = (t.match(/“/g) ?? []).length
  const close = (t.match(/”/g) ?? []).length
  if (open > close) t += '”'
  if (close > open) t = t.endsWith('”') ? t.slice(0, -1) : `“${t}`
  return t
}

async function saints(bible) {
  const all = []
  for (const file of (await readdir('content/saints')).sort()) {
    all.push(...parseSaints(await readFile(`content/saints/${file}`, 'utf8'), file))
  }
  const seen = new Set()
  for (const s of all) {
    if (seen.has(s.key)) throw new Error(`Two entries for ${s.key}`)
    seen.add(s.key)
    const text = lookUp(bible, s.verseRef).map((v) => v.t).join('\n')
    s.verse = { text: tidy(text), cite: s.verseRef.replace(/-/g, '–') }
    delete s.verseRef
  }
  for (let day = new Date(Date.UTC(2028, 0, 1)); day.getUTCFullYear() === 2028; day.setUTCDate(day.getUTCDate() + 1)) {
    const key = day.toISOString().slice(5, 10)
    if (!seen.has(key)) throw new Error(`No saint for ${key}`)
  }
  return all
}

// ---------------------------------------------------------------- write it out

async function loadBible() {
  if (!existsSync(BIBLE_CACHE)) {
    console.log('Downloading the World English Bible, British Edition…')
    const res = await fetch(BIBLE_URL)
    if (!res.ok) throw new Error(`${res.status} from ${BIBLE_URL}`)
    await mkdir('.cache', { recursive: true })
    await writeFile(BIBLE_CACHE, await res.text())
  }
  return parseUsfx(await readFile(BIBLE_CACHE, 'utf8'))
}

const bible = await loadBible()
const citations = JSON.parse(await readFile('scripts/data/citations.json', 'utf8'))
const days = await calendar()
const allSaints = await saints(bible)
const TRANSFERABLE = {
  '03-19': Object.values(days).find((d) => /^joseph_spouse/.test(d.id))?.id,
  '03-25': 'annunciation_of_the_lord',
}
const movable = new Set(allSaints.map((s) => s.key).filter((k) => !/^\d/.test(k)))

await rm(OUT, { recursive: true, force: true })
await mkdir(OUT, { recursive: true })

const months = {}
const byKey = new Map(allSaints.map((s) => [s.key, s]))
const COMMON = /^(saints?|blessed|virgin|martyrs?|bishop|priest|holy|companions|pope|lord|week|sunday)$/
const words = (name) =>
  new Set(
    name
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .match(/[a-z]{4,}/g)
      .filter((word) => !COMMON.test(word)),
  )
const summary = {}
for (const [date, day] of Object.entries(days)) {
  let feature = [day, ...day.others].find((c) => movable.has(c.id))?.id
  // Solemnities that moved because their date fell in Holy Week, on a Sunday and so on.
  const fixed = Object.entries(TRANSFERABLE).find(([, id]) => id === day.id)?.[0]
  if (fixed && fixed !== date.slice(5)) feature = fixed
  const moved = TRANSFERABLE[date.slice(5)] && TRANSFERABLE[date.slice(5)] !== day.id
  // The day page already shows these, so list only the others.
  const shown = words([date.slice(5), feature].map((key) => byKey.get(key)?.name ?? '').join(' '))
  const others = day.others.filter((c) => c.id !== feature && ![...words(c.name)].some((w) => shown.has(w)))
  summary[date] = { ...day, others, ...(feature && { feature }), ...(moved && { moved }) }
  ;(months[date.slice(0, 7)] ??= {})[date] = {
    readings: readings(date, citations, bible),
    link: officialLink(date),
  }
}
const lines = (entries) => `{\n${entries.map(([k, v]) => `${JSON.stringify(k)}:${JSON.stringify(v)}`).join(',\n')}\n}\n`
await writeFile(`${OUT}/calendar.json`, lines(Object.entries(summary)))
await writeFile(`${OUT}/saints.json`, lines(allSaints.map((s) => [s.key, s])))
for (const [month, data] of Object.entries(months)) {
  await writeFile(`${OUT}/readings-${month}.json`, lines(Object.entries(data)))
}
console.log(`${Object.keys(days).length} days, ${allSaints.length} saints and feasts, ${US ? 'US' : 'Canadian'} calendar`)
