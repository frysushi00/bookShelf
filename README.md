# 📖 FrySushi’s Reading Wrap Up 2026
 
A one-page bookshelf of the books I read in 2026, plus the ones I’m still reading. Click a spine to see its cover, rating, page count, finish date and my note.
 
![The bookshelf, with finished books and books in progress](snapshot.png)

<p>🔗 <a href="https://frysushireadingwraps.netlify.app">Come visit the site and see my yearly reading wraps!</a></p>

## Features
 
- Gallery-style shelf with colored spines and mixed fonts
- Covers from Open Library, Google Books or your own link
- Cover that tilts with the mouse or finger
- In-progress books with a yellow progress fill
- Globe, skull and succulent ornaments
 
## Files
 
| File | What it does |
| --- | --- |
| `index.html` | Page structure and fonts |
| `style.css` | Layout and styling |
| `script.js` | Finished books (`BOOKS`) |
| `shelf.js` | Spines, covers, popup and tilt |
| `reading.js` | In-progress books (`READING`) and ornaments |
 
The scripts must load in this order: `script.js`, `shelf.js`, `reading.js`.
 
## Run it
 
There’s no build step or package to install. Open `index.html` in a browser. An internet connection is needed for the fonts and online covers.
 
## Add a finished book
 
Add an entry to `BOOKS` in `script.js`:
 
```js
{ title: "Book Title", author: "Author Name", rating: 4, pages: 300,
  date: "31 Dec 2026", note: "My thoughts.", h: 260, w: 52 },
```
 
`h` and `w` are the spine’s height and width. Keep `h` at 300 or less.
 
## Add a book in progress
 
Add an entry to `READING` in `reading.js`:
 
```js
{ title: "Book Title", author: "Author Name", pages: 300, page: 120,
  note: "On progress.", h: 260, w: 52 },
```
 
`page` is where you are now, and `pages` is the total. When you finish, move the book to `BOOKS` and add `rating` and `date`.
 
## Covers
 
For a missing or wrong cover, add `cover` to the book, using a direct image link or a local file:
 
```js
cover: "covers/book-title.jpg"
```
 
Found covers are saved in the browser’s `localStorage`.
 
## Troubleshooting
 
- **Changes don’t appear:** hard refresh, or raise the version in `index.html` (for example `reading.js?v=4`).
- **Shelf is empty or incomplete:** press F12 and check the Console for errors.
 
