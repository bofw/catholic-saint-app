// Traditional prayers of the Church, in versions that are long out of copyright.

export interface Prayer {
  id: string
  title: string
  when?: string
  text: string
}

export const MYSTERIES: Record<string, string[]> = {
  Joyful: ['The Annunciation', 'The Visitation', 'The Nativity', 'The Presentation', 'The Finding in the Temple'],
  Sorrowful: [
    'The Agony in the Garden',
    'The Scourging at the Pillar',
    'The Crowning with Thorns',
    'The Carrying of the Cross',
    'The Crucifixion',
  ],
  Glorious: [
    'The Resurrection',
    'The Ascension',
    'The Descent of the Holy Spirit',
    'The Assumption of Mary',
    'The Coronation of Mary',
  ],
  Luminous: [
    'The Baptism in the Jordan',
    'The Wedding at Cana',
    'The Proclamation of the Kingdom',
    'The Transfiguration',
    'The Institution of the Eucharist',
  ],
}

/** The usual mysteries for each day of the week, Sunday first. */
export const MYSTERIES_BY_DAY = [
  'Glorious',
  'Joyful',
  'Sorrowful',
  'Glorious',
  'Luminous',
  'Sorrowful',
  'Joyful',
] as const

export const PRAYERS: Prayer[] = [
  {
    id: 'morning-offering',
    title: 'Morning Offering',
    when: 'On waking',
    text: 'O Jesus, through the Immaculate Heart of Mary,\nI offer you my prayers, works, joys and sufferings of this day,\nin union with the holy sacrifice of the Mass throughout the world.\nI offer them for all the intentions of your Sacred Heart. Amen.',
  },
  {
    id: 'our-father',
    title: 'Our Father',
    text: 'Our Father, who art in heaven,\nhallowed be thy name.\nThy kingdom come,\nthy will be done\non earth as it is in heaven.\nGive us this day our daily bread,\nand forgive us our trespasses\nas we forgive those who trespass against us.\nAnd lead us not into temptation,\nbut deliver us from evil. Amen.',
  },
  {
    id: 'hail-mary',
    title: 'Hail Mary',
    text: 'Hail Mary, full of grace, the Lord is with thee.\nBlessed art thou among women,\nand blessed is the fruit of thy womb, Jesus.\nHoly Mary, Mother of God,\npray for us sinners,\nnow and at the hour of our death. Amen.',
  },
  {
    id: 'glory-be',
    title: 'Glory Be',
    text: 'Glory be to the Father, and to the Son, and to the Holy Spirit.\nAs it was in the beginning, is now, and ever shall be,\nworld without end. Amen.',
  },
  {
    id: 'angelus',
    title: 'The Angelus',
    when: 'Morning, noon and evening',
    text: 'The Angel of the Lord declared unto Mary,\nand she conceived of the Holy Spirit.\nHail Mary…\n\nBehold the handmaid of the Lord.\nBe it done unto me according to thy word.\nHail Mary…\n\nAnd the Word was made flesh,\nand dwelt among us.\nHail Mary…\n\nPray for us, O holy Mother of God,\nthat we may be made worthy of the promises of Christ.\n\nPour forth, we beseech thee, O Lord, thy grace into our hearts, that we, to whom the Incarnation of Christ, thy Son, was made known by the message of an angel, may by his Passion and Cross be brought to the glory of his Resurrection. Through the same Christ our Lord. Amen.',
  },
  {
    id: 'grace',
    title: 'Grace before meals',
    text: 'Bless us, O Lord, and these thy gifts,\nwhich we are about to receive from thy bounty,\nthrough Christ our Lord. Amen.',
  },
  {
    id: 'come-holy-spirit',
    title: 'Come, Holy Spirit',
    when: 'Before work, study or a decision',
    text: 'Come, Holy Spirit, fill the hearts of thy faithful,\nand kindle in them the fire of thy love.\nSend forth thy Spirit, and they shall be created,\nand thou shalt renew the face of the earth. Amen.',
  },
  {
    id: 'memorare',
    title: 'Memorare',
    when: 'In need',
    text: 'Remember, O most gracious Virgin Mary, that never was it known that anyone who fled to thy protection, implored thy help, or sought thy intercession was left unaided. Inspired by this confidence, I fly unto thee, O Virgin of virgins, my Mother. To thee do I come, before thee I stand, sinful and sorrowful. O Mother of the Word Incarnate, despise not my petitions, but in thy mercy hear and answer me. Amen.',
  },
  {
    id: 'st-michael',
    title: 'Prayer to Saint Michael',
    text: 'Saint Michael the Archangel, defend us in battle.\nBe our protection against the wickedness and snares of the devil.\nMay God rebuke him, we humbly pray,\nand do thou, O Prince of the heavenly host,\nby the power of God, cast into hell Satan and all the evil spirits\nwho prowl about the world seeking the ruin of souls. Amen.',
  },
  {
    id: 'examen',
    title: 'Evening examen',
    when: 'Before bed, about five minutes',
    text: '1. Be still. Ask the Holy Spirit to help you see the day as God sees it.\n2. Give thanks for two or three particular things.\n3. Go back over the day. When were you close to God, and when did you drift away?\n4. Ask pardon for what went wrong, and speak to Jesus about one thing that stands out.\n5. Look ahead to tomorrow, and ask for the grace you will need. End with an Our Father.',
  },
  {
    id: 'contrition',
    title: 'Act of Contrition',
    text: 'O my God, I am heartily sorry for having offended thee, and I detest all my sins because of thy just punishments, but most of all because they offend thee, my God, who art all good and deserving of all my love. I firmly resolve, with the help of thy grace, to sin no more and to avoid the near occasions of sin. Amen.',
  },
  {
    id: 'eternal-rest',
    title: 'For those who have died',
    text: 'Eternal rest grant unto them, O Lord,\nand let perpetual light shine upon them.\nMay the souls of the faithful departed,\nthrough the mercy of God, rest in peace. Amen.',
  },
]
