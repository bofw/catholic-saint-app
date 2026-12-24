export interface Celebration {
  id: string
  name: string
  /** Empty for days such as Good Friday or Canada Day, which have no rank. */
  rank: string
}

export type Colour = 'purple' | 'white' | 'green' | 'red' | 'rose' | 'black' | 'gold'
export type Season = 'Advent' | 'Christmas' | 'Ordinary Time' | 'Lent' | 'Triduum' | 'Easter'

export interface Day extends Celebration {
  season: Season
  colour: Colour
  others: Celebration[]
  /** Key of a movable feast, such as Easter, to show ahead of the date's saint. */
  feature?: string
  /** The feast that belongs to this date is kept on another day this year. */
  moved?: boolean
}

export interface Saint {
  /** "MM-DD", or the name of a movable feast. */
  key: string
  name: string
  facts: string[]
  bio: string
  reflection: string
  prayer: string
  verse: { text: string; cite: string }
  quote?: { text: string; source: string }
}

export interface Reading {
  label: string
  cite: string
  /** A shorter form that may be read instead. */
  shorter?: string
  verses: { c: number; v: number; t: string }[]
}

export interface DayReadings {
  readings: Reading[]
  link?: string
}
