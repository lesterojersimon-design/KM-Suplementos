/* Entrada, polvo y frascos de la portada. */
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const movil = matchMedia('(max-width:760px)').matches;
document.querySelectorAll('video[data-v]').forEach(v => {
  const n = v.dataset.v + (movil ? '-m' : '');
  v.poster = `img/${n}.webp`; if (!quieto) { v.src = `vid/${n}.mp4`; v.play().catch(() => {}); }
});
document.addEventListener('pointerdown', () => document.querySelectorAll('video[data-v]').forEach(v => v.src && v.paused && v.play().catch(() => {})), { once: true });

/* --- polvo fino sobre la portada --- */
const polvo = (() => {
  const c = document.getElementById('polvo'), x = c.getContext('2d'); let W, H, P = [], on = true, d = Math.min(2, devicePixelRatio || 1);
  const size = () => { W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);
  const una = (px, py, f = 0) => { const a = Math.random() * 6.28, v = f * (.3 + Math.random()); P.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (f ? 0 : 14 + Math.random() * 26), r: .6 + Math.random() * 1.9, v: 1, m: .25 + Math.random() * .35, s: Math.random() * 6 }); };
  let t0 = 0;
  function paso(t) {
    if (!on) return; const dt = Math.min(.05, (t - t0) / 1000 || .016); t0 = t; x.clearRect(0, 0, W, H); x.globalCompositeOperation = 'lighter';
    if (P.length < (movil ? 18 : 34)) una(Math.random() * W, H + 6);
    P = P.filter(p => p.v > 0);
    for (const p of P) {
      p.v -= dt * p.m; p.vy -= 5 * dt; p.vx += Math.sin(t / 500 + p.s) * 24 * dt; p.vx *= 1 - .9 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      x.strokeStyle = `rgba(255,255,255,${Math.max(0, p.v) * .55})`; x.lineWidth = p.r; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * .03, p.y - p.vy * .03 + 1); x.stroke();
    }
    requestAnimationFrame(paso);
  }
  if (!quieto) requestAnimationFrame(paso);
  new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v && !on && !quieto) { on = true; requestAnimationFrame(paso); } on = v; }).observe(c);
  return { estallar: (px, py, n = 150) => { for (let i = 0; i < n; i++) una(px, py, movil ? 420 : 640); } };
})();

/* --- entrada: el logo se llena de humo, estalla y sube a su lugar en el encabezado --- */
(async () => {
  const E = document.getElementById('entrada'), L = E.querySelector('.e-logo'), c = document.querySelector('.cab .lg img');
  const fin = () => { if (E.hidden) return; E.hidden = true; llega(); document.body.classList.add('lista'); document.body.classList.remove('entrando'); };
  let ll = 0; const llega = () => { if (!ll++) Portada.empieza(); };
  await 0; if (quieto) return fin();
  E.addEventListener('click', fin); const w = ms => new Promise(r => setTimeout(r, ms));
  E.classList.add('p1'); await w(1250); if (E.hidden) return;
  polvo.estallar(innerWidth / 2, L.getBoundingClientRect().top + L.offsetHeight / 2); E.classList.add('p2'); await w(850); if (E.hidden) return;
  const a = L.getBoundingClientRect(), b = c.getBoundingClientRect();
  L.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${b.width / a.width})`;
  E.classList.add('p3'); setTimeout(llega, 250); document.body.classList.add('lista'); await w(1000); fin();
})();

/* --- portada: un producto a la vez, con su nombre gigante detrás y el humo de su color --- */
const PORTADA = [['venom-inferno', 'VENOM', 'x-sandillada', '#d0174b'], ['iso100-5', 'ISO100', 'x-r-isofruity', '#1f6fe8', 'Fruity Pebbles'], ['mr-veinz', 'VEINZ', 'x-veinz', '#7d2cf0'], ['meta-creatine', 'CREATINA', 'x-mcreatina', '#14a3c7'], ['psychotic', 'PSYCHOTIC', 'x-psychotic', '#9aa3ad']];
const Portada = (() => {
  const S = document.querySelector('.portada'), pal = S.querySelector('.pal'), esc = S.querySelector('.esc'), sel = S.querySelector('.sel'), q = i => document.getElementById(i); let i = -1, auto = !quieto, t, on = true;
  esc.innerHTML = PORTADA.map(p => `<div class="pz"><img src="img/${p[2]}.webp" alt=""><img class="ref" src="img/${p[2]}.webp" alt=""></div>`).join('');
  pal.innerHTML = PORTADA.map(p => `<div>${[...p[1]].map((l, k) => `<span style="--i:${k}">${l}</span>`).join('')}</div>`).join('');
  sel.innerHTML = PORTADA.map((p, k) => `<button data-h="${k}" aria-label="${p[1]}" aria-pressed="false"><img src="img/${p[2]}.webp" alt=""></button>`).join('');
  const Z = [...esc.children], W = [...pal.children];
  const mide = () => { const w = S.clientWidth * (movil ? .95 : .93), h = S.clientHeight * (movil ? .3 : .56); W.forEach(d => { d.style.fontSize = '100px'; d.style.fontSize = Math.min(w / d.scrollWidth * 100, h / .74) + 'px'; }); luz(); };
  const luz = () => { const r = esc.getBoundingClientRect(); Humo.luz(r.left + r.width / 2, r.top + r.height * .5); };
  const datos = () => { if (i < 0 || typeof Datos === 'undefined' || !Datos.todos) return; const p = Datos.todos.find(x => x.id === PORTADA[i][0]); if (!p) return; q('p-nom').textContent = p.nombre; const n = precioDe(p, 0); q('p-pre').textContent = n == null ? 'Precio por WhatsApp' : Q(n); };
  function va(n, golpe = true) {
    if (n === i) return; [Z, W].forEach(A => A.forEach((e, k) => { e.classList.toggle('va', k === i); e.classList.toggle('on', k === n); })); i = n;
    S.style.setProperty('--c', PORTADA[n][3]); if (on) Humo.color(PORTADA[n][3]); [...sel.children].forEach((b, k) => b.setAttribute('aria-pressed', k === n)); datos();
    if (golpe && !quieto) { Humo.golpe(1.1); const r = esc.getBoundingClientRect(), s = S.getBoundingClientRect(); polvo.estallar(r.left + r.width / 2, r.top - s.top + r.height * .55, movil ? 40 : 90); }
  }
  const sigue = () => { clearInterval(t); if (auto) t = setInterval(() => on && !document.hidden && !document.querySelector('dialog[open]') && va((i + 1) % PORTADA.length), 5200); };
  sel.addEventListener('click', e => { const b = e.target.closest('[data-h]'); if (b) { auto = false; sigue(); va(+b.dataset.h); } });
  q('p-mas').addEventListener('click', () => { const p = Datos.todos.find(x => x.id === PORTADA[i][0]); if (p) agrega(p.id, PORTADA[i][4] ?? p.o?.[0]?.[0] ?? null, 1, Z[i].firstChild); });
  document.fonts?.ready.then(mide); mide(); addEventListener('resize', mide);
  if (!quieto) {
    let mx = 0, my = 0, x = 0, y = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    const f = t => { requestAnimationFrame(f); if (!on) return; x += (mx - x) * .05; y += (my - y) * .05; esc.style.transform = `translate(${-x * 34}px,${-y * 16 + Math.sin(t / 1300) * 6}px) rotate(${x * 3}deg)`; pal.style.transform = `translate(${x * 40}px,${y * 18 + scrollY * .22}px)`; }; requestAnimationFrame(f);
  }
  new IntersectionObserver(([e]) => { on = e.isIntersecting; }).observe(S);
  return { empieza() { va(0); sigue(); }, datos, luz, get color() { return PORTADA[Math.max(0, i)][3]; } };
})();

/* --- el humo acompaña cada sección con su propio tono y fuerza --- */
{
  const T = [['#inicio', null, 1.15], ['#clientes', '#2f6fd0', .62], ['#objetivos', '#c2184a', .5], ['#vendidos', '#7d2cf0', .55], ['#catalogo', '#5a6b86', .34], ['#pres', '#5a6b86', .3], ['#envios', '#14a3c7', .6]].map(([s, c, n]) => [document.querySelector(s), c, n]);
  let ult = null, tic = false; const mira = () => {
    tic = false; const y = innerHeight * .5; let a = T[0]; for (const s of T) if (s[0].getBoundingClientRect().top <= y) a = s; if (a !== ult) { ult = a; Humo.nivel(a[2]); Humo.color(a[1] || Portada.color); }
    if (a[0].id === 'inicio') Portada.luz(); else Humo.luz(innerWidth * .72, innerHeight * .4);
    const p = document.querySelector('#pres').getBoundingClientRect(); Humo.tapa(p.top <= 0 && p.bottom >= innerHeight);
  };
  addEventListener('scroll', () => { if (!tic) { tic = true; requestAnimationFrame(mira); } }, { passive: true }); mira();
}

/* --- aparición al hacer scroll --- */
const ver = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ya'); ver.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('.sube').forEach(e => ver.observe(e));
const vv = new IntersectionObserver(es => es.forEach(({ isIntersecting: i, target: v }) => { if (i && !quieto) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: .2 });
document.querySelectorAll('video[data-solo]').forEach(v => vv.observe(v));
