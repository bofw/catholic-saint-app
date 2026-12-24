// Changes to citations.json, which was collected from the US bishops' site.

// Where Canada differs from the US list, taken from the Canadian bishops' liturgical calendar for 2026-2027:
// https://www.cccb.ca/wp-content/uploads/2024/10/2026-2027.pdf
// Every first reading, second reading and gospel in the app was compared with it. It doesn't print the psalms.
//
// These use the verse numbers of English Bibles, as the calendar does, except the psalms, which are numbered like
// citations.json. A pair is the reference to show, then the World English Bible's verses for that passage.
//
// The calendar seems to have slips in these places, so the app keeps the usual reference:
// 2026-12-05 and 2027-12-04 (Isaiah 30:19-21, "13-26"), 2027-02-19 (Matthew "5:20-16"), and
// 2027-03-24 (Matthew 26:14-26, where 26 begins the next scene).
export const CANADA = {
  '2026-12-12': { first: 'Zechariah 2:10-13', gospel: 'Luke 1:39-47' },
  '2026-12-16': { gospel: 'Luke 7:19-23' },
  '2026-12-18': { gospel: 'Matthew 1:18-24' },
  '2026-12-23': { first: 'Malachi 3:1-4; 4:5-6' },
  '2026-12-24': { first: '2 Samuel 7:1-5, 8-12, 16' },
  // The Year B readings, as on the bishops' daily readings page. The Year A ones may be read instead.
  '2026-12-27': {
    first: 'Genesis 15:1-6; 17:3b-5, 15-16; 21:1-7',
    psalm: 'Psalm 105:1-2, 3-4, 5-6, 8-9',
    second: 'Hebrews 11:8, 11-12, 17-19',
  },
  '2027-01-26': { gospel: 'Luke 10:1-9' },
  '2027-02-02': { second: 'Hebrews 2:10-11, 13b-18' },
  '2027-02-18': { first: ['Esther 14:1, 3-5, 12-14', 'Esther 4:29, 31-33, 40-42'] },
  '2027-02-21': { first: 'Genesis 22:1-2, 9-13, 15-18', second: 'Romans 8:31b-35, 37' },
  '2027-02-23': { first: 'Isaiah 1:10, 16-20, 27-28, 31' },
  '2027-02-28': { second: '1 Corinthians 1:18, 22-25' },
  '2027-03-05': { first: 'Hosea 14:1-9' },
  '2027-03-06': { first: 'Hosea 5:15b-6:6' },
  '2027-03-07': { first: '2 Chronicles 36:14-17a, 19-23' },
  '2027-03-10': { gospel: 'John 5:16-30' },
  '2027-03-11': { gospel: 'John 5:18, 31-47' },
  '2027-03-15': { first: 'Daniel 13:1-9, 15-17, 19-30, 33-64 or Daniel 13:2, 4-6, 8, 15-16, 19-23, 28, 41-46, 48-64' },
  '2027-03-17': { first: 'Daniel 3:13-20, 24, 49-50, 91-95' },
  '2027-03-20': { gospel: 'John 11:45-57' },
  '2027-03-27': { gospel: 'Mark 16:1-8' },
  '2027-03-28': { gospel: 'John 20:1-18' },
  '2027-04-17': { gospel: 'John 6:53, 60-69' },
  '2027-04-18': { first: 'Acts 4:7-12' },
  // Saint François de Laval, with readings from the commons. The calendar doesn't say which psalm.
  '2027-05-06': {
    first: '2 Timothy 4:1-5',
    psalm: 'Psalm 96:1-2a, 2b-3, 7-8a, 10',
    second: '',
    gospel: 'John 10:11-16',
  },
  '2027-05-17': { gospel: 'John 19:25-27' },
  '2027-05-22': { first: 'Sirach 17:1-4, 6-8, 10-15' },
  '2027-05-24': { first: 'Sirach 17:24-27, 29' },
  '2027-05-25': { first: ['Sirach 35:1-15', 'Sirach 35:1-12'] },
  '2027-05-26': { first: ['Sirach 36:1-2, 5-6, 13-22', 'Sirach 36:1-2, 5-6, 11-17'] },
  '2027-05-28': { first: 'Sirach 44:1, 8-13', gospel: 'Mark 11:11-25' },
  '2027-06-01': { first: 'Tobit 2:9-3:1' },
  '2027-06-02': { first: 'Tobit 3:1-6a, 7-10a, 11-13, 15b-17a' },
  '2027-06-03': { first: 'Tobit 4:20; 5:4; 6:10-11; 7:1, 9-16; 8:1, 4-9' },
  '2027-06-04': { first: 'Hosea 11:1-4, 8-9' },
  '2027-06-05': { first: 'Tobit 12:1-20' },
  '2027-06-06': { first: 'Genesis 3:8-15' },
  '2027-06-11': { gospel: 'Matthew 10:7-13' },
  '2027-06-20': { first: 'Job 38:1-4, 8-11' },
  '2027-06-25': { first: 'Genesis 17:1, 5, 9-10, 15-22' },
  '2027-07-04': { first: 'Ezekiel 2:3-5' },
  '2027-07-06': { first: 'Genesis 32:22-32' },
  '2027-07-10': { first: 'Genesis 49:29-31, 33; 50:15-26' },
  '2027-07-20': { first: 'Exodus 14:21-15:1, 20-21', gospel: 'Matthew 12:46, 48-50' },
  '2027-07-22': { gospel: 'John 20:1, 11-18' },
  '2027-07-26': { first: 'Sirach 44:1, 8, 10-15', psalm: 'Psalm 132:11, 13-14, 17-18', gospel: 'Matthew 13:16-17' },
  '2027-07-27': { first: 'Exodus 33:7-11; 34:4b-9, 28' },
  '2027-07-29': { gospel: 'Luke 10:38-42' },
  '2027-08-01': { first: 'Exodus 16:2-4, 12-15, 31a' },
  '2027-08-04': { first: 'Numbers 13:1-2, 25-33; 14:1-2b, 26-29, 34-35' },
  '2027-08-11': {
    first: 'Deuteronomy 31:1-8',
    psalm: 'Deuteronomy 32:3-4ab, 7, 8, 9 and 12',
    gospel: 'Matthew 18:1-5, 10, 12-14',
  },
  '2027-08-15': { second: '1 Corinthians 15:20-26' },
  '2027-08-20': { first: 'Ruth 1:1-2ab, 3-6, 14b-16, 22' },
  '2027-08-22': { second: 'Ephesians 4:32-5:2, 21-32', gospel: 'John 6:53, 60-69' },
  '2027-09-08': { first: 'Micah 5:2-5a' },
  '2027-09-13': { first: '1 Timothy 2:1-7' },
  '2027-09-15': { first: 'Hebrews 5:7-9', psalm: 'Psalm 31:2-3a, 3bc-4, 5-6, 15-16, 20' },
  '2027-09-25': { first: 'Zechariah 2:1-5, 10-11' },
  '2027-10-02': { first: 'Exodus 23:20-23a', psalm: 'Psalm 91:1-2, 3-4, 5-6, 10-11' },
  '2027-10-03': { first: 'Genesis 2:7ab, 15, 18-24' },
  '2027-10-04': { first: 'Jonah 1:1-2:1, 10' },
  '2027-10-07': { first: 'Malachi 3:13-4:2' },
  '2027-10-09': { first: 'Joel 3:12-21' },
  '2027-10-18': { first: '2 Timothy 4:9-17a' },
  '2027-10-19': { first: 'Romans 5:12, 15b, 17-21' },
  '2027-10-25': { first: 'Romans 8:11-17' },
  '2027-10-28': { gospel: 'Luke 6:12-19' },
  '2027-11-15': { first: '1 Maccabees 1:10-15, 41-43, 54-57, 62-64' },
  '2027-11-23': { first: 'Daniel 2:3, 9a, 10a, 27a, 31-45' },
  // The US list has Thanksgiving Day.
  '2027-11-25': {
    first: 'Daniel 6:11-28',
    psalm: 'Daniel 3:68, 69, 70, 71, 72, 73, 74',
    second: '',
    gospel: 'Luke 21:20-28',
  },
  '2027-11-26': { first: 'Daniel 7:1-14' },
  '2027-11-29': { first: 'Isaiah 2:1-5', gospel: 'Matthew 8:5-11, 13' },
  '2027-12-05': { second: 'Philippians 1:3-6, 8-11' },
  '2027-12-11': { gospel: 'Matthew 17:10-13' },
  '2027-12-15': { gospel: 'Luke 7:19-23' },
  '2027-12-18': { gospel: 'Matthew 1:18-24' },
  '2027-12-19': { first: 'Micah 5:2-5a' },
  '2027-12-20': { first: 'Isaiah 7:10-14; 8:10d' },
  '2027-12-23': { first: 'Malachi 3:1-4; 4:5-6' },
  '2027-12-24': { first: '2 Samuel 7:1-5, 8-12, 16' },
  '2027-12-27': { gospel: 'John 20:2-8' },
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
