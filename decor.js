document.head.insertAdjacentHTML('beforeend', `<style>
.orn{padding:0 14px}
.orn svg{display:block;width:calc(var(--size)*var(--s));height:auto;overflow:visible}
</style>`);

function ornament(size, viewBox, art) {
  const slot = document.createElement('div');
  slot.className = 'slot orn';
  slot.innerHTML = `<svg style="--size:${size}px" viewBox="${viewBox}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`;
  return slot;
}

const globe = ornament(112, '0 0 110 140', `
  <circle cx="55" cy="55" r="38" fill="#1f4fd8"/>
  <path fill="#007a53" d="M30 30q14-13 29-9l-4 11 9 7-12 9-3 13-10-4-3-12-11-3zM66 58l15-6 10 8q-3 17-17 26l-4-14-8-5z"/>
  <g fill="none" stroke="#f2efe9" stroke-width="1" opacity=".55"><ellipse cx="55" cy="55" rx="17" ry="38"/><path d="M17 55h76M23 36h64M23 74h64"/></g>
  <g fill="none" stroke="#f2efe9" stroke-width="4"><path d="M76 9A51 51 0 0 1 34 101M55 106v25"/></g>
  <path fill="#f2efe9" d="M25 140q4-11 30-11t30 11z"/>`);

const skull = ornament(72, '0 0 80 76', `
  <path fill="#f2efe9" d="M40 2C18 2 5 17 5 36c0 11 5 18 13 22v12q0 6 6 6h32q6 0 6-6V58c8-4 13-11 13-22C75 17 62 2 40 2z"/>
  <g fill="#111"><ellipse cx="25" cy="38" rx="10" ry="11"/><ellipse cx="55" cy="38" rx="10" ry="11"/><path d="M40 47l-6 11h12z"/></g>
  <path stroke="#111" stroke-width="2.5" d="M31 65v11M40 65v11M49 65v11"/>`);

const flower = (x, y, color) => `<g transform="translate(${x} ${y})" fill="${color}">
  ${[0, 72, 144, 216, 288].map(r => `<ellipse cy="-9" rx="6.5" ry="9" transform="rotate(${r})"/>`).join('')}
  <circle r="5" fill="#ffd100"/></g>`;

const vase = ornament(96, '0 0 100 170', `
  <path fill="none" stroke="#007a53" stroke-width="3" d="M50 112Q48 70 26 46M50 112Q52 60 55 22M50 112Q60 80 78 54"/>
  <path fill="#007a53" d="M45 88q-22-3-26-20 20 0 26 20zM58 82q4-17 23-19-4 18-23 19z"/>
  ${flower(26, 44, '#e4002b')}${flower(55, 20, '#c9b6e4')}${flower(78, 52, '#ff6a13')}
  <path fill="#1f4fd8" d="M38 104h24l-3 12c14 7 17 20 13 33-2 9-6 16-9 21H37c-3-5-7-12-9-21-4-13-1-26 13-33z"/>
  <path fill="none" stroke="#f2efe9" stroke-width="3" d="M30 138q20 8 40 0"/>`);

const old = shelf.querySelector('.sep');
old.before(skull);
old.replaceWith(globe);
shelf.append(vase);
