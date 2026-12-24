import type { Saint } from './types'

const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()

export function matches(saint: Saint, query: string): boolean {
  const text = plain([saint.name, ...saint.facts, saint.bio].join(' '))
  return plain(query)
    .split(/\s+/)
    .every((word) => text.includes(word))
}

/** Typographer's quotation marks for text typed with plain ones. */
export const curly = (text: string) =>
  text.replace(/'/g, '’').replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”')
