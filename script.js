const BOOKS = [
  { title: "Demons", author: "Fyodor Dostoevsky", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1524586008i/5695.jpg", rating: 5, pages: 733, date: "17 Dec 2026", note: "what the actual fuck...", h: 250, w: 48, tilt: 1 },
  { title: "Jakarta Sebelum Pagi", author: "Ziggy Zezsyazeoviennazabrizkie", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1487142037i/34311766.jpg",rating: 2.5, pages: 280, date: "23 Nov 2026", note: "Respect to the author karena sudah membuka jalan berdonasi untuk Palestine.", h: 285, w: 60, tilt: -3 },
  { title: "Seporsi Mie Ayam Sebelum Mati", author: "Brian Khrisna", rating: 2, pages: 216, date: "17 Nov 2026", note: "Mungkin tujuannya bagus, tp kesannya fetish sama kaum marjinal dan cerita sedih 😅.", h: 230, w: 58, tilt: 2 },
  { title: "Hantu Padang", author: "Esha Tegar Putra", cover: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1708549795i/208970824.jpg",rating: 3, pages: 74, date: "13 Nov 2026", note: "Dapat gratis karena ikut acara nonblok, siapa sangka bagus.", h: 270, w: 44, tilt: -1 },
  { title: "Mata yang Enak Dipandang", author: "Ahmad Tohari", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1384913224i/18867903.jpg", rating: 3, pages: 216, date: "22 Oct 2026", note: "Not a big fan of Ahmad Tohari's writing, but this one is a really good critics of how we act towards marginalised people. This is what Brian Khrisna thinks he writes, but failed lmao.", h: 260, w: 62, tilt: 3 },
  { title: "The Karamazov Brothers", author: "Fyodor Dostoevsky", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1427728126i/4934.jpg", rating: 4.5, pages: 796, date: "21 Oct 2026", note: "What a book. what a journey. what a tale. holy big chonky book. three different brothers, three perspective of life. a tale about faith, conscience, and love. ivan is how most of us view the world with hatred like dmitri's. but should we be like alyosha? not in this country tho.", h: 295, w: 64, tilt: -4 },
  { title: "The Anthropocene Reviewed", author: "John Green", rating: 4, pages: 304, date: "5 Sept 2026", note: "I love the closing, but i ain't Ameerican (didn't hit close). so 4 star it is!", h: 240, w: 60, tilt: 2 },
  { title: "Piranesi", author: "Susanna Clark", rating: 3, pages: 245, date: "1 Sept 2026", note: "IDK what the hype is about, I don't find it that GOOD as a lot of Booktokk people were saying. Or maybe it's just the translation...", h: 275, w: 46, tilt: -2 },
  { title: "Crime and Punishment", author: "Fyodor Dostoevsky", rating: 4.5, pages: 560, date: "26 Aug 2026", note: "This was a long awaited read (started 2022 LMAO), my 1st intro to full novel by Dostoevsky.", h: 210, w: 56, tilt: 1 },
  { title: "1Q84 Part 3", author: "Haruki Murakami", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1483103331i/10357575.jpg", rating: 2, pages: 473, date: "6 Aug 2026", note: "That ending was really bad, it destroys everything i like about book 1 & 2 ngl.", h: 300, w: 48, tilt: -3 },
  { title: "Asal Mula", author: "Neil deGrasse Tyson", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1565014541l/52527839.jpg", rating: 4, pages: 332, date: "29 July 2026", note: "Eyy an enjoyable one. this is the 2nd most enjoyable astronomy/astrophysics book that i read this year. Just full of fun-fact and Neil is funny as heck lmao.", h: 255, w: 46, tilt: 2 },
  { title: "The Master and Margarita", author: "Mikhail Bulgakov", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1327867963i/117833.jpg", rating: 3.5, pages: 372, date: "10 July 2026", note: "This was fun and i call it buku nyawit (cause it is crazy as fuck). This was a critics towards Russia's government i believe.", h: 288, w: 60, tilt: -2 },
  { title: "Saha", author: "Cho Nam-Joo", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1661527877i/60165461.jpg", rating: 2, pages: 240, date: "2 July 2026", note: "Girl needs to write seperate book for all those unmatched plots, very messy book.", h: 215, w: 44, tilt: 3 },
  { title: "The Voyage of the Dawn Treader", author: "C.S. Lewis", rating: 3.5, pages: 248, date: "24 June 2026", note: "2 more books to goooo.", h: 298, w: 62, tilt: -1 },
  { title: "Girl One", author: "Sara Flannery Murphy", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1601598840i/54785541.jpg", rating: 3.5, pages: 368, date: "10 June 2026", note: "Didn't expect it to be really good. WOMAN RULES!!", h: 232, w: 48, tilt: 2 },
  { title: "Out There", author: "Michael Wall, PhD", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1531169600i/39088976.jpg", rating: 3, pages: 256, date: "24 May 2026", note: "Funny reads, anyone can understand it.", h: 268, w: 46, tilt: -3 },
  { title: "Tiga Menit Terakhir", author: "Paul Davies", rating: 4.5, pages: 188, date: "7 May 2026", note: "Best reads of science book in my life. that's it. go and read it.", h: 242, w: 56, tilt: 1 },
  { title: "Undermajordomo Minor", author: "Patrick deWitt", rating: 2.75, pages: 352, date: "26 April 2026", note: "Comedy is not my thing really... but this is fun", h: 280, w: 60, tilt: -2 },
  { title: "A Universe from Nothing", author: "Lawrence M. Krauss", rating: 3.5, pages: 204, date: "21 April 2026", note: "A very complex reads ngl, very dense", h: 226, w: 58, tilt: 3 },
  { title: "Remembrance of Earth's Past (1,2,3)", author: "Liu Cixin", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1489466028i/34569357.jpg", rating: 4.8, pages: 1724, date: "17 April 2026", note: "The best sci-fi trilogy i've read. very smart, enjoyable, sometimes funny, mostly dark and depressing lmao. BEST SERIES I HAVE FINISHED THIS YEAR!!", h: 296, w: 64, tilt: -1 },
  { title: "Before Dawn and the End of the World", author: "Inio Asano", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1452263989i/5429217.jpg", rating: 3, pages: 276, date: "2 April 2026", note: "The only manga i read this year sadly, just as depressing as other Asano sense's works", h: 252, w: 62, tilt: 2 },
  { title: "Borne", author: "Jeff Vandermeer", rating: 3.5, pages: 323, date: "19 March 2026", note: "I guess everyone would feel maternal towards borne, that's my dawgg.", h: 218, w: 44, tilt: -3 },
  { title: "Thus Spoke Zarathustra", author: "Friedrich Nietzsche", rating: 3, pages: 327, date: "8 Feb 2026", note: "I still don't understand what nietzche means...", h: 272, w: 58, tilt: 1 },
  { title: "The Blade Itself", author: "Joe Abercrombie", rating: 4, pages: 515, date: "12 Jan 2026", note: "I really want to finish this series but can't find book 2 and 3... Glokta is me, i am Glokta sadly", h: 246, w: 56, tilt: -2 },
];

const coverCache = {};

function render() {
  const booksPerShelf = 9; 
  
  for (let i = 0; i < 3; i++) {
    const shelfEl = document.getElementById(`shelf-${i}`);
    const chunk = BOOKS.slice(i * booksPerShelf, (i + 1) * booksPerShelf);
    
    shelfEl.innerHTML = chunk.map((b, localIdx) => {
      const globalIdx = i * booksPerShelf + localIdx;
      const isDark = globalIdx % 2 === 0;
      return `
        <div class="spine ${isDark ? 'dark' : ''}"
             style="height:${b.h}px;width:${b.w}px;transform:rotate(${b.tilt}deg)"
             data-idx="${globalIdx}" title="${b.title}">
          <div class="v-text s-author">${b.author}</div>
          <div class="v-text s-title">${b.title}</div>
        </div>`;
    }).join('');

    shelfEl.querySelectorAll('.spine').forEach(el => {
      el.addEventListener('click', () => openBook(BOOKS[+el.dataset.idx]));
    });
  }
}

function openBook(b) {
  document.getElementById('modalTitle').textContent = b.title;
  document.getElementById('modalAuthor').textContent = b.author;
  document.getElementById('modalRating').textContent = `★ ${b.rating}`;
  document.getElementById('modalPages').textContent = b.pages;
  document.getElementById('modalDate').textContent = b.date;
  document.getElementById('modalNote').textContent = b.note;
  document.getElementById('bookModal').classList.add('active');
  loadCover(b);
}

async function loadCover(b) {
  const img = document.getElementById('modalCover');
  const placeholder = document.getElementById('modalPlaceholder');
  img.classList.remove('loaded');
  img.style.display = 'none';
  placeholder.style.display = 'none';
  const key = b.title.toLowerCase().trim();
  if (coverCache[key] !== undefined) {
    if (coverCache[key]) {
      img.src = coverCache[key];
      img.style.display = 'block';
    } else {
      placeholder.textContent = b.title;
      placeholder.style.display = 'flex';
    }
    return;
  }
  let url = null;
  try {
    const q = encodeURIComponent(b.title);
    const res = await fetch(`https://openlibrary.org/search.json?q=${q}&limit=5&fields=cover_i,title`);
    const data = await res.json();
    const match = data.docs?.find(d => 
      d.title.toLowerCase().includes(b.title.toLowerCase().split(' ')[0])
    );
    if (match && match.cover_i) {
      url = `https://covers.openlibrary.org/b/id/${match.cover_i}-L.jpg`;
    }
  } catch (e) {}
  if (!url) {
    try {
      const q = encodeURIComponent(`intitle:"${b.title}"`);
      const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${q}&maxResults=1`);
      const data = await res.json();
      if (data.items?.[0]?.volumeInfo?.imageLinks?.thumbnail) {
        url = data.items[0].volumeInfo.imageLinks.thumbnail;
      }
    } catch (e) {}
  }
  coverCache[key] = url;
  img.onerror = () => {
    img.style.display = 'none';
    placeholder.textContent = b.title;
    placeholder.style.display = 'flex';
    coverCache[key] = null; 
  };
  if (url) {
    img.src = url;
    img.style.display = 'block';
  } else {
    placeholder.textContent = b.title;
    placeholder.style.display = 'flex';
  }
}

document.getElementById('modalClose').addEventListener('click', () =>
  document.getElementById('bookModal').classList.remove('active'));
document.getElementById('bookModal').addEventListener('click', e => {
  if (e.target.id === 'bookModal') e.target.classList.remove('active');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.getElementById('bookModal').classList.remove('active');
});

render();