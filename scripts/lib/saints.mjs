// Reads the files in content/saints. The format is described in content/README.md.

export function parseSaints(markdown, file = '') {
  const saints = []
  for (const block of markdown.split(/^## /m).slice(1)) {
    const [head, ...lines] = block.trim().split('\n')
    const [key, name, ...facts] = head.split('|').map((s) => s.trim())
    const fail = (what) => {
      throw new Error(`${file} ${key} ${name}: ${what}`)
    }
    const field = (mark) => lines.filter((l) => l.startsWith(`${mark} `)).map((l) => l.slice(2).trim())
    const bio = lines.filter((l) => l.trim() && !/^[>+@"] /.test(l))
    const [reflection, ...r2] = field('>')
    const [prayer, ...p2] = field('+')
    const [verseRef, ...v2] = field('@')
    const [quote, ...q2] = field('"')
    if (!name) fail('no name')
    if (bio.length !== 1) fail('needs exactly one paragraph about the saint')
    if (!reflection || !prayer || !verseRef) fail('needs a reflection (>), a prayer (+) and a verse (@)')
    if (r2.length + p2.length + v2.length + q2.length) fail('a mark is used twice')
    const saint = { key, name, facts, bio: bio[0], reflection, prayer, verseRef }
    if (quote) {
      const [text, source] = quote.split('|').map((s) => s.trim())
      if (!source) fail('every quote needs a source after a |')
      saint.quote = { text, source }
    }
    saints.push(saint)
  }
  return saints
}
