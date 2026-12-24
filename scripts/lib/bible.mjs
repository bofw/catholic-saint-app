// Reads a USFX Bible file into { book: { chapter: { verse: text } } }.
// Line breaks in the text mark lines of poetry.

const DROP = [
  /<f [^>]*>.*?<\/f>/gs, // footnotes
  /<x [^>]*>.*?<\/x>/gs, // cross references
  /<d>.*?<\/d>/gs, // psalm titles
  /<s(?: [^>]*)?>.*?<\/s>/gs, // section headings
  /<qs>.*?<\/qs>/gs, // "Selah"
  /<cl>.*?<\/cl>/gs,
  /<p sfm="(?:ms|mt|mr|sp|r|is|ip)[^>]*>.*?<\/p>/gs,
]

export function parseUsfx(xml) {
  const bible = {}
  for (const [, book, body] of xml.matchAll(/<book id="(\w+)">(.*?)<\/book>/gs)) {
    const text = DROP.reduce((t, re) => t.replace(re, ''), body)
    const chapters = {}
    let chapter
    let verse
    for (const token of text.split(/(<[^>]+>)/)) {
      let m
      if (!token.startsWith('<')) {
        if (verse) chapters[chapter][verse] += token.replace(/\s+/g, ' ')
      } else if ((m = token.match(/^<c id="(\w+)"/))) {
        chapter = m[1]
        verse = undefined
        chapters[chapter] ??= {}
      } else if ((m = token.match(/^<v id="([\w-]+)"/))) {
        verse = m[1]
        chapters[chapter][verse] ??= ''
      } else if (token.startsWith('<ve')) {
        verse = undefined
      } else if (verse && chapters[chapter][verse].trim() && /^<[pqb][ >/]/.test(token)) {
        chapters[chapter][verse] += token[1] === 'q' ? '\n' : ' '
      }
    }
    for (const verses of Object.values(chapters)) {
      for (const v of Object.keys(verses)) {
        verses[v] = verses[v].replace(/ {2,}/g, ' ').replace(/ *\n */g, '\n').trim()
      }
    }
    bible[book] = chapters
  }
  return bible
}
