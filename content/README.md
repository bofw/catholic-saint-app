# The saints

`saints/01-january.md` to `saints/12-december.md` have one entry for each date, including 29 February.
`saints/movable.md` has the feasts whose date changes, such as Easter. After a change, run `npm run data`.

An entry looks like this:

```
## 01-07 | Saint André Bessette | Religious | 1845–1937

One paragraph about the person's life.

> A reflection.

+ A prayer.

@ Psalm 84:11

" A quotation | Where it comes from
```

- The heading has the date, the name, and any facts to show under the name. Movable feasts use the
  [romcal](https://github.com/romcal/romcal) id in place of the date.
- `@` is one Bible reference, with the verse numbers of the Lectionary. The build looks up the text.
- The quotation is optional. It must name its source: if you can't find one, leave the quotation out.
- Say so in the text when a story is legend or tradition.
