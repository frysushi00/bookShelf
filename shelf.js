const COLORS = [['#e4002b','#fff'],['#2d2b2b','#fff'],['#ffd100','#111'],['#1f4fd8','#fff'],['#e9e4da','#111'],['#007a53','#fff'],['#ff6a13','#111'],['#c9b6e4','#111']];
const FONTS = ['400 Anton','700 "Cormorant Garamond"','400 "Bebas Neue"','italic 700 "Playfair Display"','700 "Space Grotesk"','400 "DM Serif Display"','800 Syne','400 "Archivo Black"'];
const SEARCH = {
  '1Q84 Part 3': '1Q84',
  "Remembrance of Earth's Past (1,2,3)": 'The Three-Body Problem',
  'Asal Mula': 'Origins',
  'Tiga Menit Terakhir': 'The Last Three Minutes'
};
const $ = id => document.getElementById(id);
const shelf = $('shelf'), modal = $('modal'), card = $('card'), img = $('cover');


const cache = new Map();
const json = url => fetch(url, { signal: AbortSignal.timeout(7000) }).then(r => { if (!r.ok) throw r.status; return r.json(); });
const preload = url => new Promise((ok, no) => {
  const i = new Image();
  i.onload = () => i.naturalWidth > 10 ? ok(url) : no();
  i.onerror = no;
  i.src = url;
});
async function openLibrary(t, a) {
  const d = await json(`https://openlibrary.org/search.json?title=${encodeURIComponent(t)}&limit=8&fields=cover_i,author_name`);
  const hit = d.docs.find(x => x.cover_i && x.author_name?.join(' ').toLowerCase().includes(a));
  if (!hit) throw 0;
  return preload(`https://covers.openlibrary.org/b/id/${hit.cover_i}-M.jpg`);
}
async function google(t, a) {
  const d = await json(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(`intitle:"${t}" inauthor:${a}`)}&maxResults=5`);
  const url = d.items?.map(x => x.volumeInfo.imageLinks?.thumbnail).find(Boolean);
  if (!url) throw 0;
  return preload(url.replace('http:', 'https:'));
}
function getCover(b) {
  if (cache.has(b.title)) return cache.get(b.title);
  let saved;
  try { saved = localStorage.getItem('cover:' + b.title); } catch {}
  const t = SEARCH[b.title] || b.title;
  const a = b.author.split(' ').pop().toLowerCase();
  const p = (b.cover || saved ? preload(b.cover || saved) : Promise.any([openLibrary(t, a), google(t, a)]))
    .then(url => { try { localStorage.setItem('cover:' + b.title, url); } catch {} return url; })
    .catch(() => { cache.delete(b.title); try { localStorage.removeItem('cover:' + b.title); } catch {} return null; });
  cache.set(b.title, p);
  return p;
}

let current;
async function openBook(b, [bg]) {
  current = b;
  $('mTitle').textContent = b.title;
  $('mAuthor').textContent = b.author;
  $('mRating').textContent = `★ ${b.rating} / 5`;
  $('mPages').textContent = b.pages;
  $('mDate').textContent = b.date;
  $('mNote').textContent = b.note;
  $('ph').textContent = b.title;
  img.classList.remove('on');
  img.removeAttribute('src');
  modal.style.setProperty('--bg', bg);
  modal.showModal();
  const url = await getCover(b);
  if (url && current === b) { img.src = url; img.alt = 'Cover of ' + b.title; img.classList.add('on'); }
}

BOOKS.forEach((b, i) => {
  const color = COLORS[i % COLORS.length];
  const slot = document.createElement('div');
  slot.className = 'slot';
  const el = document.createElement('button');
  el.className = 'spine';
  el.style.cssText = `--h:${b.h};--w:${b.w};--bg:${color[0]};--fg:${color[1]}`;
  el.innerHTML = '<div class="t"><span></span></div><div class="a"></div>';
  const title = el.querySelector('span');
  title.textContent = b.title;
  title.style.font = `${FONTS[i % FONTS.length]}, serif`;
  title.style.fontSize = '19px';
  el.querySelector('.a').textContent = b.author;
  el.onclick = () => openBook(b, color);
  el.onpointerenter = el.onfocus = () => getCover(b);
  slot.append(el);
  shelf.append(slot);
});

function fit() {
  shelf.querySelectorAll('.t').forEach(box => {
    const s = box.firstChild;
    let size = 19;
    s.style.fontSize = size + 'px';
    while (size > 7 && (s.offsetWidth > box.clientWidth || s.scrollHeight > box.clientHeight)) s.style.fontSize = (size -= .5) + 'px';
  });
}
fit();
document.fonts.ready.then(fit);
document.fonts.addEventListener('loadingdone', fit);
addEventListener('resize', fit);

$('stats').textContent = `${BOOKS.length} entries, ${BOOKS.reduce((n, b) => n + b.pages, 0).toLocaleString('en')} pages`;
$('close').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };

// PARALLAX UNTUK COVER BUKU
const tilt = (x, y) => { card.style.setProperty('--x', x); card.style.setProperty('--y', y); };
card.onpointermove = e => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = card.parentElement.getBoundingClientRect();
  tilt((e.clientX - r.left) / r.width - .2, (e.clientY - r.top) / r.height - .5);
};
card.onpointerleave = card.onpointerup = () => tilt(0, 0);
