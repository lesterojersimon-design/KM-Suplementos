/* Dibuja el envase de los productos que todavía no tienen foto propia. */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let artN = 0;
const SHAPES = {
  // cuerpo, tapa, etiqueta [x,y,w,h], curva de etiqueta, color de tapa
  tambo:  { b: 'M62 112Q62 92 88 86L212 86Q238 92 238 112L238 316Q238 336 214 338L86 338Q62 336 62 316Z', t: 'M84 38Q84 32 92 32L208 32Q216 32 216 38L216 84Q150 92 84 84Z', l: [62, 138, 176, 158], k: 9 },
  frasco: { b: 'M66 118L234 118Q238 118 238 124L238 316Q238 330 224 332Q150 342 76 332Q62 330 62 316L62 124Q62 118 66 118Z', t: 'M56 70Q56 62 66 62L234 62Q244 62 244 70L244 114Q150 124 56 114Z', l: [62, 138, 176, 172], k: 9 },
  bote:   { b: 'M88 132Q90 112 112 106L188 106Q210 112 212 132L212 318Q212 334 196 336Q150 342 104 336Q88 334 88 318Z', t: 'M100 52Q100 46 108 46L192 46Q200 46 200 52L200 104Q150 110 100 104Z', l: [88, 150, 124, 150], k: 6 },
  liquido:{ b: 'M106 138Q108 112 130 100L130 84L170 84L170 100Q192 112 194 138L194 326Q194 338 182 340Q150 344 118 340Q106 338 106 326Z', t: 'M124 44Q124 38 130 38L170 38Q176 38 176 44L176 84Q150 88 124 84Z', l: [106, 160, 88, 144], k: 5 },
  lata:   { b: 'M106 66L194 66L204 88L204 316L194 336Q150 344 106 336L96 316L96 88Z', t: 'M108 58Q150 50 192 58L194 68Q150 74 106 68Z', l: [96, 88, 108, 230], k: 5, m: 1 },
  bolsa:  { b: 'M60 60L240 60Q236 90 240 130Q246 250 238 334Q150 346 62 334Q54 250 60 130Q64 90 60 60Z', t: 'M60 60L240 60L238 84L62 84Z', l: [58, 118, 184, 180], k: 4 },
  gel:    { b: 'M108 70L192 70L190 96Q206 160 200 330L100 330Q94 160 110 96Z', t: 'M108 70L192 70L191 86L109 86Z', l: [98, 130, 104, 166], k: 3 },
  tubo:   { b: 'M114 96L186 96L186 330Q150 338 114 330Z', t: 'M108 58Q108 52 114 52L186 52Q192 52 192 58L192 96Q150 102 108 96Z', l: [114, 116, 72, 194], k: 5 },
  barra:  { b: 'M70 130L230 130L230 270L70 270Z', t: 'M54 126L62 134L54 142L62 150L54 158L62 166L54 174L62 182L54 190L62 198L54 206L62 214L54 222L62 230L54 238L62 246L54 254L62 262L54 274L72 274L72 126Z', l: [72, 130, 158, 140], k: 0 },
  caja:   { b: 'M66 92L234 92L234 332L66 332Z', t: 'M66 92L84 66L252 66L234 92Z', l: [66, 120, 168, 180], k: 0, box: 1 }
};
const lum = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) / 255; };
function lineas(t, max) {
  const o = []; let l = '';
  for (const w of t.split(/\s+/)) { if (l && (l + ' ' + w).length > max) { o.push(l); l = w; } else l = l ? l + ' ' + w : w; }
  if (l) o.push(l);
  return o.slice(0, 4);
}
function arte(p) {
  const s = SHAPES[p.f] || SHAPES.frasco, id = 'e' + (++artN), c = /^#[0-9a-f]{6}$/i.test(p.c || '') ? p.c : '#c8102e';
  const [x, y, w, h] = s.l, k = s.k, cx = x + w / 2, claro = lum(c) > .62, tx = claro ? '#111' : '#fff';
  const nombre = p.nombre.replace(/\b[\d.,]+\s?(lb|g|oz|ml|kg|mg)\b/gi, '').replace(/\s+/g, ' ').trim();
  const max = Math.max(8, Math.round(w / 12.5)), L = lineas(nombre, max), largo = Math.max(...L.map(l => l.length));
  const fs = Math.min(34, (w - 18) / (largo * .44), (h * .56) / L.length), y0 = y + h * .47 - (L.length - 1) * fs * .5;
  const lab = `M${x} ${y}Q${cx} ${y + k * 2} ${x + w} ${y}L${x + w} ${y + h}Q${cx} ${y + h + k * 2} ${x} ${y + h}Z`;
  return `<svg class="arte" viewBox="0 0 300 370" role="img" aria-label="${esc(p.marca + ' ' + p.nombre)}"><defs>
<linearGradient id="${id}a"><stop offset="0" stop-color="#000" stop-opacity=".72"/><stop offset=".16" stop-color="#000" stop-opacity=".12"/><stop offset=".27" stop-color="#fff" stop-opacity=".34"/><stop offset=".36" stop-color="#fff" stop-opacity=".04"/><stop offset=".68" stop-color="#000" stop-opacity=".16"/><stop offset=".93" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient>
<clipPath id="${id}b"><path d="${s.b}"/></clipPath></defs>
<ellipse cx="150" cy="342" rx="${w * .62}" ry="9" fill="#000" opacity=".55"/>
<path d="${s.b}" fill="${s.m ? '#c9ccd0' : s.box ? c : '#17181a'}"/><g clip-path="url(#${id}b)"><path d="${lab}" fill="${c}"/><path d="M${x} ${y + h * .78}Q${cx} ${y + h * .78 + k * 2} ${x + w} ${y + h * .78}V${y + h + 30}H${x}Z" fill="#0b0b0c" opacity=".82"/></g>
<path d="${s.t}" fill="${s.m ? '#e4e6e8' : s.box ? c : '#222326'}"/>${s.box ? `<path d="${s.t}" fill="#fff" opacity=".22"/>` : ''}
<g text-anchor="middle" font-family="Saira X, sans-serif" fill="${tx}"><text x="${cx}" y="${y + 24 + k}" font-size="${Math.min(15, (w - 14) / (p.marca.length * .5))}" font-weight="600">${esc(p.marca)}</text>
${L.map((l, i) => `<text x="${cx}" y="${y0 + i * fs * .98 + fs * .3 + k}" font-size="${fs}" font-weight="800">${esc(l)}</text>`).join('')}
<text x="${cx}" y="${y + h * .78 + 22 + k}" font-size="13" font-weight="600" fill="#fff">${esc(String(p.tam || '').slice(0, Math.round(w / 6)))}</text></g>
<path d="${s.b}" fill="url(#${id}a)"/><path d="${s.t}" fill="url(#${id}a)"/>${s.t && !s.box && !s.m ? `<g clip-path="url(#${id}b)"></g>` : ''}</svg>`;
}
