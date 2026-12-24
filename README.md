# Catholic Saint Daily

A saint, a reflection, a prayer and the Mass readings for every day, on the Catholic calendar for Canada. It's a small
website that can be installed on a phone and works offline.

```
npm install
npm run dev      # work on the app
npm test         # check the content, calendar and readings
npm run build    # make the site in dist/
npm run data     # rebuild public/data after changing the content or the calendar
```

- **Saints:** edit the files in [`content/`](content/README.md), then run `npm run data`.
- **Calendar:** `CALENDAR=us npm run data` switches to the United States. The notes on the readings and About pages
  are written for Canada, so change those too.
- **Mass readings:** they run from 1 December 2026 to 31 December 2027. To go further, add references to
  `scripts/data/citations.json` and move the end date in `scripts/build-data.mjs`.
- **Bible text:** the app shows the World English Bible, British Edition, because the translations read at Mass are
  under copyright. See [`THIRD_PARTY.md`](THIRD_PARTY.md).

Vercel publishes `main` at https://catholic-saint-app.vercel.app and makes a preview of each pull request.
