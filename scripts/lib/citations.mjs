// Turns a Lectionary citation ("2 Samuel 7:1-5, 8b-12") into verses of the
// World English Bible, British Edition.
//
// The Lectionary numbers Old Testament verses the way the Hebrew Bible does.
// English Bibles in the King James tradition, the WEB included, sometimes don't:
// they leave psalm titles unnumbered and break some chapters elsewhere.
// `toWeb` converts between the two.

const BOOKS = {
  Genesis: 'GEN', Exodus: 'EXO', Leviticus: 'LEV', Numbers: 'NUM', Deuteronomy: 'DEU',
  Joshua: 'JOS', Judges: 'JDG', Ruth: 'RUT', '1 Samuel': '1SA', '2 Samuel': '2SA',
  '1 Kings': '1KI', '2 Kings': '2KI', '1 Chronicles': '1CH', '2 Chronicles': '2CH',
  Ezra: 'EZR', Nehemiah: 'NEH', Tobit: 'TOB', Judith: 'JDT', Esther: 'ESG',
  '1 Maccabees': '1MA', '2 Maccabees': '2MA', Job: 'JOB', Psalm: 'PSA', Psalms: 'PSA',
  Proverbs: 'PRO', Ecclesiastes: 'ECC', 'Song of Songs': 'SNG', Wisdom: 'WIS', Sirach: 'SIR',
  Isaiah: 'ISA', Jeremiah: 'JER', Lamentations: 'LAM', Baruch: 'BAR', Ezekiel: 'EZK',
  Daniel: 'DAG', Hosea: 'HOS', Joel: 'JOL', Amos: 'AMO', Obadiah: 'OBA', Jonah: 'JON',
  Micah: 'MIC', Nahum: 'NAM', Habakkuk: 'HAB', Zephaniah: 'ZEP', Haggai: 'HAG',
  Zechariah: 'ZEC', Malachi: 'MAL', Matthew: 'MAT', Mark: 'MRK', Luke: 'LUK', John: 'JHN',
  Acts: 'ACT', Romans: 'ROM', '1 Corinthians': '1CO', '2 Corinthians': '2CO',
  Galatians: 'GAL', Ephesians: 'EPH', Philippians: 'PHP', Colossians: 'COL',
  '1 Thessalonians': '1TH', '2 Thessalonians': '2TH', '1 Timothy': '1TI', '2 Timothy': '2TI',
  Titus: 'TIT', Philemon: 'PHM', Hebrews: 'HEB', James: 'JAS', '1 Peter': '1PE',
  '2 Peter': '2PE', '1 John': '1JN', '2 John': '2JN', '3 John': '3JN', Jude: 'JUD',
  Revelation: 'REV',
}
const ONE_CHAPTER = new Set(['OBA', 'PHM', '2JN', '3JN', 'JUD'])

// Psalms whose title takes one or two verse numbers in the Hebrew numbering.
const TITLE_1 = [
  3, 4, 5, 6, 7, 8, 9, 12, 13, 18, 19, 20, 21, 22, 30, 31, 34, 36, 38, 39, 40, 41, 42, 44, 45, 46,
  47, 48, 49, 53, 55, 56, 57, 58, 59, 61, 62, 63, 64, 65, 67, 68, 69, 70, 75, 76, 77, 80, 81, 83,
  84, 85, 88, 89, 92, 102, 108, 140, 142,
]
const TITLE_2 = [51, 52, 54, 60]
export const psalmOffset = (n) => (TITLE_2.includes(n) ? 2 : TITLE_1.includes(n) ? 1 : 0)

// [book, chapter, first verse, last verse, target chapter, amount added to the verse]
const SHIFTS = [
  ['GEN', 32, 1, 1, 31, 54], ['GEN', 32, 2, 33, 32, -1],
  ['EXO', 7, 26, 29, 8, -25], ['EXO', 8, 1, 28, 8, 4],
  ['EXO', 21, 37, 37, 22, -36], ['EXO', 22, 1, 30, 22, 1],
  ['LEV', 5, 20, 26, 6, -19], ['LEV', 6, 1, 23, 6, 7],
  ['NUM', 17, 1, 15, 16, 35], ['NUM', 17, 16, 28, 17, -15],
  ['NUM', 30, 1, 1, 29, 39], ['NUM', 30, 2, 17, 30, -1],
  ['DEU', 13, 1, 1, 12, 31], ['DEU', 13, 2, 19, 13, -1],
  ['DEU', 23, 1, 1, 22, 29], ['DEU', 23, 2, 26, 23, -1],
  ['DEU', 28, 69, 69, 29, -68], ['DEU', 29, 1, 28, 29, 1],
  ['1SA', 21, 2, 16, 21, -1], ['1SA', 24, 1, 1, 23, 28], ['1SA', 24, 2, 23, 24, -1],
  ['2SA', 19, 1, 1, 18, 32], ['2SA', 19, 2, 44, 19, -1],
  ['1KI', 5, 1, 14, 4, 20], ['1KI', 5, 15, 32, 5, -14],
  ['2KI', 12, 1, 1, 11, 20], ['2KI', 12, 2, 22, 12, -1],
  ['NEH', 3, 33, 38, 4, -32], ['NEH', 4, 1, 17, 4, 6],
  ['NEH', 10, 1, 1, 9, 37], ['NEH', 10, 2, 40, 10, -1],
  ['JOB', 40, 25, 32, 41, -24], ['JOB', 41, 1, 26, 41, 8],
  ['ECC', 4, 17, 17, 5, -16], ['ECC', 5, 1, 19, 5, 1],
  ['SNG', 7, 1, 1, 6, 12], ['SNG', 7, 2, 14, 7, -1],
  ['ISA', 8, 23, 23, 9, -22], ['ISA', 9, 1, 20, 9, 1], ['ISA', 64, 1, 11, 64, 1],
  ['JER', 8, 23, 23, 9, -22], ['JER', 9, 1, 25, 9, 1],
  ['EZK', 21, 1, 5, 20, 44], ['EZK', 21, 6, 37, 21, -5],
  ['DAG', 3, 98, 100, 4, -97], ['DAG', 4, 1, 34, 4, 3],
  ['DAG', 6, 1, 1, 5, 30], ['DAG', 6, 2, 29, 6, -1],
  ['HOS', 2, 1, 2, 1, 9], ['HOS', 2, 3, 25, 2, -2],
  ['HOS', 12, 1, 1, 11, 11], ['HOS', 12, 2, 15, 12, -1],
  ['HOS', 14, 1, 1, 13, 15], ['HOS', 14, 2, 10, 14, -1],
  ['JOL', 3, 1, 5, 2, 27], ['JOL', 4, 1, 21, 3, 0],
  ['JON', 2, 1, 1, 1, 16], ['JON', 2, 2, 11, 2, -1],
  ['MIC', 4, 14, 14, 5, -13], ['MIC', 5, 1, 14, 5, 1],
  ['NAM', 2, 1, 1, 1, 14], ['NAM', 2, 2, 14, 2, -1],
  ['ZEC', 2, 1, 4, 1, 17], ['ZEC', 2, 5, 17, 2, -4],
  ['MAL', 3, 19, 24, 4, -18],
  // Places where the WEB follows a different Greek text or order.
  ['DAG', 3, 53, 53, 3, 1], ['DAG', 3, 54, 54, 3, 2], ['DAG', 3, 56, 67, 3, 1],
  ['SIR', 36, 4, 16, 36, 1],
  ['ROM', 16, 25, 27, 14, -1],
  ['2CO', 13, 13, 13, 13, 1],
  // The Lectionary prints the Greek additions to Esther as chapters A to F.
  ['ESG', 'C', 12, 30, 4, 17],
]

/** Lectionary chapter and verse to WEB chapter and verse(s). */
export function toWeb(book, chapter, verse) {
  if (book === 'PSA') {
    const v = verse - psalmOffset(chapter)
    // The last verse of Psalm 13 is two verses in the WEB.
    if (chapter === 13 && verse === 6) return [[13, 5], [13, 6]]
    return v > 0 ? [[chapter, v]] : []
  }
  // The second half of Isaiah 63:19 opens chapter 64 in the WEB.
  if (book === 'ISA' && chapter === 63 && verse === 19) return [[63, 19], [64, 1]]
  if (book === 'DAG' && chapter === 3 && verse === 52) return [[3, 52], [3, 53]]
  const s = SHIFTS.find(([b, c, from, to]) => b === book && c === chapter && verse >= from && verse <= to)
  return s ? [[s[4], verse + s[5]]] : [[chapter, verse]]
}

const BOOK_RE = new RegExp(`^(${Object.keys(BOOKS).sort((a, b) => b.length - a.length).join('|')})\\s+(.*)$`)

/**
 * Parses a citation into a book code and verse ranges, in Lectionary numbering.
 * Letters that mark part of a verse are dropped, because a translation other than
 * the Lectionary's can't be split at the same place.
 */
export function parseCitation(citation) {
  const m = citation.trim().replace(/\.$/, '').match(BOOK_RE)
  if (!m) throw new Error(`Unknown book: ${citation}`)
  const book = BOOKS[m[1]]
  let rest = m[2].replace(/[–—]/g, '-').replace(/\s*(?:and|&)\s*/g, ', ')
  if (ONE_CHAPTER.has(book) && !rest.includes(':')) rest = `1:${rest}`
  const ranges = []
  let chapter
  if (book === 'ESG' && rest.startsWith('C:')) {
    chapter = 'C'
    rest = rest.slice(2)
  }
  for (const part of rest.split(/[,;]\s*/)) {
    if (!part.trim()) continue
    const p = part.trim().match(/^(?:(\d+):)?(\d+)[a-z]*(?:\s*-\s*(?:(\d+):)?(\d+)[a-z]*)?$/i)
    if (!p) throw new Error(`Can't read "${part}" in ${citation}`)
    if (p[1]) chapter = Number(p[1])
    if (!chapter) throw new Error(`No chapter in ${citation}`)
    const start = [chapter, Number(p[2])]
    if (p[3]) chapter = Number(p[3])
    ranges.push([start, [chapter, Number(p[4] ?? p[2])]])
  }
  return { book, ranges }
}

/**
 * Looks a citation up in a parsed Bible: { book: { chapter: { verse: text } } }.
 * Set `english` when the citation already has the verse numbers of English Bibles.
 */
export function lookUp(bible, citation, { english = false } = {}) {
  const convert = english ? (_book, chapter, verse) => [[chapter, verse]] : toWeb
  const { book, ranges } = parseCitation(citation)
  const chapters = bible[book]
  const seen = new Set()
  const verses = []
  const push = (c, v) => {
    const key = `${c}:${v}`
    if (seen.has(key)) return
    seen.add(key)
    const text = chapters[c]?.[v]
    if (text === undefined) throw new Error(`${citation}: no ${book} ${key}`)
    if (text) verses.push({ c, v, t: text })
  }
  for (const [[c1, v1], [c2, v2]] of ranges) {
    if (c1 === c2) {
      for (let v = v1; v <= v2; v++) convert(book, c1, v).forEach(([c, w]) => push(c, w))
      continue
    }
    const [ec, ev] = convert(book, c2, v2).at(-1)
    let [c, v] = convert(book, c1, v1)[0]
    while (c < ec || (c === ec && v <= ev)) {
      if (chapters[c]?.[v] === undefined && c < ec) {
        c += 1
        v = 1
        continue
      }
      push(c, v)
      v += 1
    }
  }
  if (!verses.length) throw new Error(`${citation}: no text`)
  return verses
}
