const READING = [
  { title: 'The Monk', author: 'Matthew Gregory lewis', cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1754975077i/93157.jpg", pages: 495, page: 144, note: 'Saving this one for 2027.', h: 270, w: 56 },
  { title: 'Orang-orang di Persimpangan Kiri Jalan', author: 'Soe Hok Gie', cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1464618963i/1283197.jpg", pages: 312, page: 100, note: 'On progress.', h: 245, w: 48 },
  { title: 'What I Talk About When I Talk About Running', author: 'Haruki Murakami', cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1473397159i/2195464.jpg", pages: 188, page: 30, note: 'On progress.', h: 260, w: 48 }
];

document.head.insertAdjacentHTML('beforeend', `<style>
.orn{padding:0 14px}
.orn svg{display:block;width:calc(var(--size)*var(--s));height:auto;overflow:visible}
.spine.reading{border:2px solid #111;background:linear-gradient(to top,#ffd100 var(--done),#fff var(--done))}
</style>`);

// UNTUK TAMPILKAN HIASAN
function ornament(size, viewBox, art) {
  const slot = document.createElement('div');
  slot.className = 'slot orn';
  slot.innerHTML = `<svg style="--size:${size}px" viewBox="${viewBox}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`;
  return slot;
}

// HIASAN GACOR
const skull = ornament(72, '0 0 80 76', `
  <path fill="#f2efe9" d="M40 2C18 2 5 17 5 36c0 11 5 18 13 22v12q0 6 6 6h32q6 0 6-6V58c8-4 13-11 13-22C75 17 62 2 40 2z"/>
  <g fill="#111"><ellipse cx="25" cy="38" rx="10" ry="11"/><ellipse cx="55" cy="38" rx="10" ry="11"/><path d="M40 47l-6 11h12z"/></g>
  <path stroke="#111" stroke-width="2.5" d="M31 65v11M40 65v11M49 65v11"/>`);
const globe = ornament(112, '0 0 110 140', `
  <circle cx="55" cy="55" r="38" fill="#1f4fd8"/>
  <path fill="#007a53" d="M30 30q14-13 29-9l-4 11 9 7-12 9-3 13-10-4-3-12-11-3zM66 58l15-6 10 8q-3 17-17 26l-4-14-8-5z"/>
  <g fill="none" stroke="#f2efe9" stroke-width="1" opacity=".55"><ellipse cx="55" cy="55" rx="17" ry="38"/><path d="M17 55h76M23 36h64M23 74h64"/></g>
  <path fill="none" stroke="#f2efe9" stroke-width="4" d="M76 9A51 51 0 0 1 34 101M55 106v25"/>
  <path fill="#f2efe9" d="M25 140q4-11 30-11t30 11z"/>`);
const vase = ornament(96, '0 0 100 150', `
  <path fill="#007a53" d="M46 100Q18 84 6 52q30 12 48 44zM54 100q28-16 40-48-30 12-48 44z"/>
  <path fill="#2f9e6e" d="M45 100Q25 62 27 24q22 30 28 74zM55 100q20-38 18-76-22 30-28 74z"/>
  <path fill="#6fbf8f" d="M42 100Q38 45 50 4q12 41 8 96z"/>
  <path fill="#1f4fd8" d="M18 96h64v10H18zM23 106h54l-8 44H31z"/>`);
shelf.append(skull, globe);


READING.forEach(b => {
  const done = Math.min(100, Math.round(b.page / b.pages * 100));
  const slot = document.createElement('div');
  slot.className = 'slot';
  const el = document.createElement('button');
  el.className = 'spine reading';
  el.style.cssText = `--h:${b.h};--w:${b.w};--fg:#111;--done:${done}%`;
  el.innerHTML = '<div class="t"><span></span></div><div class="a"></div>';
  el.querySelector('span').textContent = b.title;
  el.querySelector('span').style.fontFamily = '"DM Serif Display", serif';
  el.querySelector('.a').textContent = b.author;
  el.title = `${b.title}: ${done}% read`;
  el.onclick = () => {
    openBook(b, ['#ffd100']);
    $('mRating').textContent = 'Not rated yet';
    $('mPages').textContent = `${b.page} of ${b.pages}`;
    $('mDate').textContent = `Still reading (${done}%)`;
  };
  el.onpointerenter = el.onfocus = () => getCover(b);
  slot.append(el);
  shelf.append(slot);
});
shelf.append(vase);
fit();
$('stats').textContent += `, On Progress: ${READING.length} Books`;