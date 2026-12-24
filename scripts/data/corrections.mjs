// Changes to citations.json, which was collected from the US bishops' site.

// Days when Canada reads something else, or when the source had a gap.
// Order: first reading, psalm, second reading, gospel.
export const CANADA = {
  // The US page shows the Ascension, which Canada keeps on the Sunday.
  '2027-05-06': ['Acts 18:1-8', 'Psalm 98:1, 2-3ab, 3cd-4', '', 'John 16:16-20'],
  // A feast in Canada, with its own readings.
  '2027-07-26': ['Sirach 44:1, 10-15', 'Psalm 132:11, 13-14, 17-18', '', 'Matthew 13:16-17'],
  // The US page shows Thanksgiving Day.
  '2027-11-25': ['Daniel 6:12-28', 'Daniel 3:68, 69, 70, 71, 72, 73, 74', '', 'Luke 21:20-28'],
}

export const FIXES = {
  '2027-02-01': ['Hebrews 11:32-40', 'Psalm 31:20, 21, 22, 23, 24', '', 'Mark 5:1-20'],
  // The Easter Vigil: the first of its seven Old Testament readings, the epistle and the gospel.
  '2027-03-27': ['Genesis 1:1-2:2', 'Psalm 118:1-2, 16-17, 22-23', 'Romans 6:3-11', 'Mark 16:1-7'],
}

// Typing slips in the source.
export const SPELLING = {
  'Psalm 85:9-10-11-12, 13-14': 'Psalm 85:9-10, 11-12, 13-14',
  'Sirach 51:12 cd-20': 'Sirach 51:12cd-20',
  'Matthew 15: 21-28': 'Matthew 15:21-28',
  'Jonah 1:1–2:1-2, 11': 'Jonah 1:1-2:2, 11',
  'Psalm 146:2, 5-6ab, 6c- 7, 8-9a': 'Psalm 146:2, 5-6ab, 6c-7, 8-9a',
}

// Where the WEB needs different verse numbers to give the same passage.
export const WEB_VERSES = {
  'Sirach 17:20-24': 'Sirach 17:24-29',
  'Tobit 6:10-11; 7:1bcde, 9-17; 8:4-9a': 'Tobit 6:10-11; 7:1, 9-17; 8:4-8',
}
