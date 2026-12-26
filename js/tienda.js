/* Catálogo, buscador, carrito y pedido por WhatsApp. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const Q = n => 'Q' + Number(n).toLocaleString('es-GT', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const lee = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const pone = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const limpia = o => JSON.parse(JSON.stringify(o));
const ic = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;

async function pide(url, cuerpo) {
  const bin = cuerpo instanceof Blob; let r; try { r = await fetch(url, { method: 'POST', headers: { 'Content-Type': bin ? cuerpo.type : 'application/json' }, body: bin ? cuerpo : JSON.stringify(cuerpo) }); } catch (e) { throw new Error('Revisa tu conexión e intenta de nuevo.'); }
  const d = await r.json().catch(() => ({})); if (!r.ok) { if (r.status === 401 && url !== '/api/sesion') Datos.vencida = true; throw new Error(d.error || 'Intenta de nuevo en un momento.'); } return d;
}

/* ---------- Datos: base + cambios del panel ---------- */
const COL = ['productos', 'categorias', 'objetivos', 'ajustes'];
const Datos = {
  cambios: Object.fromEntries(COL.map(c => [c, {}])), modo: 'local', db: null, assets: null, api: false, dentro: true,
  productos: [], categorias: [], objetivos: [], ajustes: AJUSTES_BASE,
  arma() {
    const une = (base, ch) => { const m = new Map(base.map(x => [x.id, x])); Object.values(ch).forEach(x => x && m.set(x.id, { ...(m.get(x.id) || {}), ...x })); return [...m.values()].filter(x => !x.borrado); };
    this.productos = une(PRODUCTOS_BASE, this.cambios.productos); this.categorias = une(CATEGORIAS_BASE, this.cambios.categorias);
    this.objetivos = une(OBJETIVOS_BASE, this.cambios.objetivos); this.ajustes = { ...AJUSTES_BASE, ...(this.cambios.ajustes.general || {}) };
    this.todos = this.productos; this.productos = this.todos.filter(p => p.img || this.ajustes.sinFoto); this.todos.forEach(p => { const c = this.cat(p.cat); p._obj = p.obj?.length ? p.obj : c.obj || []; p._i = indice(p, c); });
  },
  cat(id) { return this.categorias.find(c => c.id === id) || { id, nombre: 'Otros', obj: [], beneficios: [], claves: '' }; },
  /* sitio en Vercel: los cambios viven en /api */
  async nube() {
    this.api = true; this.modo = 'nube'; this.dentro = false; const pon = d => COL.forEach(c => this.cambios[c] = d?.[c] || {});
    pon(lee('km-nube', null)); this.arma(); pinta();
    await Promise.all([this.trae(), location.hash === '#panel' ? this.sesion() : 0]); this.vigila();
  },
  async trae() {
    try {
      const r = await fetch('/api/datos', { cache: 'no-cache' }); if (!r.ok) throw 0; const d = await r.json();
      const nuevo = Object.fromEntries(COL.map(c => [c, d[c] || {}])); if (JSON.stringify(nuevo) === JSON.stringify(this.cambios)) return true;
      COL.forEach(c => this.cambios[c] = nuevo[c]); pone('km-nube', this.cambios); this.arma(); pinta(); window.Panel?.refresca(); return true;
    } catch (e) { return false; }
  },
  /* páginas abiertas: revisan cambios cada 8 s y al volver a la pestaña */
  vigila() {
    const mira = () => !document.hidden && this.trae();
    setInterval(mira, 8000); document.addEventListener('visibilitychange', mira); addEventListener('focus', mira);
  },
  async sesion() {
    try { const r = await fetch('/api/sesion', { cache: 'no-store' }); if (!r.ok) throw 0; const s = await r.json(); this.creado = s.creado; this.dentro = s.dentro; this.caido = false; if (s.dentro) await this.trae(); } catch (e) { this.caido = true; }
    this.listo = true; window.Panel?.dibuja();
  },
  async guarda(col, doc) {
    doc = limpia(doc); for (const k in doc) if (k[0] === '_') delete doc[k];
    if (this.db) await this.db.doc(`${col}/${doc.id}`).set(doc); else if (this.api) await pide('/api/datos', { col, doc });
    this.cambios[col] = { ...this.cambios[col], [doc.id]: doc };
    if (this.api) pone('km-nube', this.cambios); else if (!this.db && !pone('km-cambios', this.cambios)) throw new Error('El navegador no tiene espacio para guardar más fotos.');
    this.arma(); pinta();
  },
  async inicia() {
    if (!window.claude?.use && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return this.nube();
    const l = lee('km-cambios', null); if (l) COL.forEach(c => this.cambios[c] = l[c] || {}); this.arma(); pinta();
    if (!window.claude?.use) { $('#adm').hidden = false; return; }
    const user = await claude.use('user'), dueno = (await user?.isOwner()) ?? false; $('#adm').hidden = !dueno;
    const db = await claude.use('db'); if (!db) return;
    this.db = db; this.modo = 'nube'; this.assets = dueno ? await claude.use('assets') : null; COL.forEach(c => this.cambios[c] = {});
    COL.forEach(c => db.collection(c).onSnapshot(s => { this.cambios[c] = Object.fromEntries(s.docs.map(d => { const x = { ...d.data() }; return [x.id, x]; })); this.arma(); pinta(); window.Panel?.refresca(); }, () => {}));
  }
};

/* ---------- Buscador por palabras clave ---------- */
const plano = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9.]+/g, ' ').trim();
const junta = t => t.replace(/\b(iso|omega|c|gf)\s+(\d+)\b/g, '$1$2');
const MUDAS = new Set('de la el los las un una para con sin y o en que me quiero busco necesito del al por suplemento suplementos'.split(' '));
const SIN = { protein: 'proteina', proteinas: 'proteina', prote: 'proteina', creatine: 'creatina', creatinas: 'creatina', preentreno: 'pre', preworkout: 'pre', preentrenos: 'pre', preentrenamiento: 'pre', masa: 'masa', gainer: 'ganador', bcaas: 'bcaa', quemadores: 'quemador', adelgazar: 'quemador', bajar: 'quemador', multivitaminas: 'vitaminas', vitamina: 'vitaminas', libras: 'lb', libra: 'lb', dragón: 'dragon', on: 'optimum', electrolito: 'electrolitos', gomas: 'gomitas' };
function indice(p, c) {
  const ob = p._obj.map(o => Datos.objetivos.find(x => x.id === o)?.nombre).join(' ');
  return [[plano(p.nombre), 6], [plano(p.marca), 6], [plano(c.nombre), 5], [plano(c.claves + ' ' + (p.claves || '')), 4], [plano((p.o || []).map(o => o[0]).join(' ') + ' ' + (p.tam || '')), 2], [plano(ob), 2]].map(([t, w]) => [junta(t).split(' '), w]);
}
function cerca(a, b) { // tolera una letra de error
  if (Math.abs(a.length - b.length) > 1 || a.length < 4) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}
function busca(txt, L = Datos.productos) {
  const T = junta(plano(txt)).split(' ').filter(t => t && !MUDAS.has(t)).map(t => SIN[t] || t); if (!T.length) return null;
  const R = L.map(p => {
    let n = 0, hit = 0;
    for (const t of T) { let b = 0; for (const [ws, w] of p._i) for (const x of ws) { const s = x === t ? w : x.startsWith(t) ? w * .75 : cerca(t, x) ? w * .45 : 0; if (s > b) b = s; } if (b) { hit++; n += b; } }
    return { p, n: n + (p.top ? .5 : 0), hit };
  });
  const todas = R.filter(r => r.hit === T.length), usa = todas.length ? todas : R.filter(r => r.hit >= Math.max(1, T.length - 1) && r.hit);
  return { exacta: !!todas.length, lista: usa.sort((a, b) => b.hit - a.hit || b.n - a.n).map(r => r.p) };
}

/* ---------- Pintado ---------- */
const colorDe = p => Datos.objetivos.find(o => o.id === p._obj[0])?.color || '#ff7a1a';
const buenaImg = s => /^(img\/|\/_blob\/|data:image\/|blob:|https:\/\/)/.test(s || '') ? s : '';
const foto = (p, i) => { const im = buenaImg((i != null && p.o?.[i]?.[3]) || p.img); return `<span class="foto" style="--c:${esc(/^#[0-9a-f]{6}$/i.test(p.c || '') ? p.c : colorDe(p))}">${im ? `<img src="${esc(im)}" alt="${esc(p.marca + ' ' + p.nombre)}" loading="lazy">` : arte(p)}</span>`; };
const fotoGrande = foto;
const precioDe = (p, i) => p.o?.[i]?.[1] ?? p.precio ?? null, antesDe = (p, i) => p.o?.[i]?.[1] != null ? p.o[i][2] : p.antes;
const varia = p => new Set((p.o || []).map((_, i) => precioDe(p, i))).size > 1;
const precio = (p, i) => { const v = precioDe(p, i ?? 0), a = antesDe(p, i ?? 0); return v == null ? '<span class="pre c">Precio por WhatsApp</span>' : `<span class="pre">${i == null && varia(p) ? '<small style="font:400 15px \'Saira S\'">Desde </small>' + Q(Math.min(...p.o.map((_, k) => precioDe(p, k)))) : Q(v)}${a > v ? `<s>${Q(a)}</s>` : ''}</span>`; };
const tarjeta = p => `<article class="tar${p.agotado ? ' ago' : ''}" data-p="${esc(p.id)}">${foto(p)}${p.agotado ? '<span class="sello">Agotado</span>' : antesDe(p, 0) > precioDe(p, 0) ? `<span class="sello of">${Math.round((1 - precioDe(p, 0) / antesDe(p, 0)) * 100)}% menos</span>` : ''}<span class="m">${esc(p.marca)}</span><h3><button data-ver="${esc(p.id)}">${esc(p.nombre)}</button></h3><div class="pr">${precio(p)}<button class="mas" data-mas="${esc(p.id)}" aria-label="Agregar ${esc(p.nombre)}"${p.agotado ? ' hidden' : ''}>${ic('mas')}</button></div></article>`;
const F = { q: '', obj: '', cat: '', mar: '', ord: '', n: 24 };
function filtra() {
  const b = busca(F.q); let L = b ? b.lista : [...Datos.productos].sort((a, c) => (c.top || 0) - (a.top || 0));
  L = L.filter(p => (!F.obj || p._obj.includes(F.obj)) && (!F.cat || p.cat === F.cat) && (!F.mar || p.marca === F.mar));
  const v = p => precioDe(p, 0); if (F.ord === 'a') L.sort((a, c) => (v(a) ?? 1e9) - (v(c) ?? 1e9)); if (F.ord === 'd') L.sort((a, c) => (v(c) ?? -1) - (v(a) ?? -1)); if (F.ord === 'n') L.sort((a, c) => a.nombre.localeCompare(c.nombre));
  return { L, exacta: !b || b.exacta };
}
function pintaReja() {
  const { L, exacta } = filtra();
  $('#cuenta').textContent = !L.length ? '' : (L.length === 1 ? '1 producto' : L.length + ' productos') + (exacta ? '' : ' parecidos a tu búsqueda');
  $('#reja').innerHTML = L.slice(0, F.n).map(tarjeta).join('') || `<div class="vacio"><b>No lo encontramos en el catálogo</b>Escríbenos y vemos si te lo conseguimos.<br><br><a class="b" target="_blank" rel="noopener" href="${wa('Hola KM Suplementos, busco: ' + F.q)}">Preguntar por WhatsApp</a></div>`;
  $('#vermas').hidden = L.length <= F.n; $('#qx').hidden = !F.q;
  $$('#fobj .chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.o === F.obj));
}
const wa = t => `https://wa.me/${String(Datos.ajustes.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(t)}`;
function pinta() { Portada.datos();
  $('#objs').innerHTML = Datos.objetivos.map(o => { const n = Datos.productos.filter(p => p._obj.includes(o.id)).length; return `<button class="obj" data-obj="${esc(o.id)}">${buenaImg(o.img) ? `<img src="${esc(o.img)}" alt="" loading="lazy">` : ''}<div><h3>${esc(o.nombre)}</h3><p>${esc(o.texto)}</p><small>Ver ${n} productos</small></div></button>`; }).join('');
  $('#top').innerHTML = Datos.productos.filter(p => p.top).map(tarjeta).join('');
  $('#fobj').innerHTML = [{ id: '', nombre: 'Todo' }, ...Datos.objetivos].map(o => `<button class="chip" data-o="${esc(o.id)}">${esc(o.nombre)}</button>`).join('');
  const op = (a, t, v) => `<option value="">${t}</option>` + a.map(([i, n]) => `<option value="${esc(i)}"${i === v ? ' selected' : ''}>${esc(n)}</option>`).join('');
  $('#fcat').innerHTML = op(Datos.categorias.filter(c => Datos.productos.some(p => p.cat === c.id)).map(c => [c.id, c.nombre]), 'Categoría', F.cat);
  $('#fmar').innerHTML = op([...new Set(Datos.productos.map(p => p.marca))].sort((a, b) => a.localeCompare(b)).map(m => [m, m]), 'Marca', F.mar);
  const A = Datos.ajustes; $('#e1').textContent = Q(A.envio); $('#e2').textContent = A.envioParque ? Q(A.envioParque) : 'Parque'; $('#e3').textContent = `En Chimaltenango te lo entregamos en el parque${A.envioParque ? '' : ', sin costo de envío'}. Coordinamos la hora por WhatsApp.`;
  $('#ig').href = 'https://instagram.com/' + encodeURIComponent(A.instagram); $$('[data-wa]').forEach(a => a.href = wa(a.dataset.wa));
  pintaReja(); cuentaCarro(); if ($('#carrito').open) pintaCarro();
}

/* ---------- Ficha ---------- */
let sel = null;
function abreFicha(id, i = 0) {
  const p = Datos.todos.find(x => x.id === id); if (!p) return; sel = { p, i, n: 1 }; pintaFicha(); const d = $('#ficha'); if (!d.open) d.showModal(); d.scrollTop = 0; (d.querySelector('.fi') || d).scrollTop = 0;
}
function pintaFicha() {
  const { p, i, n } = sel, c = Datos.cat(p.cat), y = $('#ficha .ft')?.scrollTop || 0, z = $('#ficha .fi')?.scrollTop || 0, ben = p.beneficios?.length ? p.beneficios : c.beneficios || [];
  $('#ficha').innerHTML = `<button class="cx" data-cierra aria-label="Cerrar">${ic('x')}</button><div class="fi"><div style="position:relative">${fotoGrande(p, i)}${p.img ? '' : '<span class="ilu">Imagen ilustrativa</span>'}</div><div class="ft"><span class="m">${esc(p.marca)} · ${esc(c.nombre)}</span><h2 tabindex="-1" autofocus>${esc(p.nombre)}</h2><p>${esc(p.desc)}</p>${precio(p, i)}
${p.o?.length ? `<div class="sab" role="group" aria-label="Opción">${p.o.map((o, k) => `<button data-op="${k}" aria-pressed="${k === i}">${esc(o[0])}</button>`).join('')}</div>` : ''}
<div class="comp">${p.agotado ? `<a class="b w" target="_blank" rel="noopener" href="${wa(`Hola, ¿cuándo vuelve a haber ${p.marca} ${p.nombre}?`)}">Avísame cuando haya</a>` : `<div class="cant"><button data-n="-1" aria-label="Menos">−</button><b>${n}</b><button data-n="1" aria-label="Más">+</button></div><button class="b w" id="agrega">Agregar al carrito</button>`}</div>
<h3>Para qué sirve</h3><p>${esc(p.para || c.para)}</p><h3>Beneficios</h3><ul>${ben.map(b => `<li>${ic('ok')}${esc(b)}</li>`).join('')}</ul><h3>Cómo tomarlo</h3><p>${esc(p.uso || c.uso)}</p>${p.tam ? `<h3>Presentación</h3><p>${esc(p.tam)}</p>` : ''}<p class="av">${esc(p.cuidado || c.cuidado || '')} Sigue siempre la etiqueta del producto.</p></div></div>`;
  $('#ficha .ft').scrollTop = y; $('#ficha .fi').scrollTop = z;
}

/* ---------- Carrito ---------- */
let carro = lee('km-carro', []), paso = 1, datos = lee('km-datos', { modo: 'envio' });
const DEP = 'Alta Verapaz,Baja Verapaz,Chimaltenango,Chiquimula,El Progreso,Escuintla,Guatemala,Huehuetenango,Izabal,Jalapa,Jutiapa,Petén,Quetzaltenango,Quiché,Retalhuleu,Sacatepéquez,San Marcos,Santa Rosa,Sololá,Suchitepéquez,Totonicapán,Zacapa'.split(',');
const lineasCarro = () => carro.map(c => { const p = Datos.todos.find(x => x.id === c.id); if (!p) return null; const i = Math.max(0, (p.o || []).findIndex(o => o[0] === c.op)); return { c, p, i, v: precioDe(p, i) }; }).filter(Boolean);
const cuentaCarro = () => { const n = lineasCarro().reduce((s, l) => s + l.c.n, 0); $$('.num').forEach(e => e.textContent = n || ''); };
function totales() { const L = lineasCarro(), sub = L.reduce((s, l) => s + (l.v || 0) * l.c.n, 0), env = datos.modo === 'parque' ? Datos.ajustes.envioParque : Datos.ajustes.envio; return { L, sub: Math.round(sub * 100) / 100, env, tot: Math.round((sub + env) * 100) / 100, falta: L.some(l => l.v == null) }; }
function agrega(id, op, n = 1, desde) {
  const p = Datos.todos.find(x => x.id === id); op = op ?? p.o?.[0]?.[0] ?? ''; const y = carro.find(c => c.id === id && c.op === op); y ? y.n += n : carro.push({ id, op, n });
  pone('km-carro', carro); cuentaCarro(); vuela(desde); avisa(`${p.nombre} agregado`); navigator.vibrate?.(12);
}
function vuela(o) {
  if (!o || quieto) return; const a = o.getBoundingClientRect(), t = $$('.num').map(n => n.parentElement).find(e => e.offsetParent !== null || e.getClientRects().length), b = t.getBoundingClientRect(), k = o.cloneNode(true);
  k.classList.add('vuela'); k.style.cssText = ''; Object.assign(k.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', aspectRatio: 'auto' }); ($('dialog[open]') || document.body).append(k);
  const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
  k.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * .45}px,${dy * .45 - 60}px) scale(.5) rotate(-6deg)`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.05)`, opacity: .3 }], { duration: 620, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => { k.remove(); t.classList.remove('pum'); void t.offsetWidth; t.classList.add('pum'); };
}
let tv; function avisa(t) { const a = $('#aviso'); ($('dialog[open]') || document.body).append(a); a.textContent = t; requestAnimationFrame(() => a.classList.add('on')); clearTimeout(tv); tv = setTimeout(() => a.classList.remove('on'), 1900); }
function pintaTot() { const t = totales(); return `<div class="to"><span>Productos</span><span>${Q(t.sub)}${t.falta ? ' + por confirmar' : ''}</span></div><div class="to"><span>${datos.modo === 'parque' ? 'Entrega en el parque' : 'Envío'}</span><span>${t.env ? Q(t.env) : 'Sin costo'}</span></div><div class="to t"><span>Total</span><span>${Q(t.tot)}${t.falta ? '*' : ''}</span></div>${t.falta ? '<p class="nt">* Falta sumar los productos sin precio. Te lo confirmamos por WhatsApp antes de pagar.</p>' : ''}`; }
function pintaCarro() {
  const { L } = totales(), C = $('#cr'); if (!L.length) paso = 1;
  const y = C.querySelector('.cu')?.scrollTop || 0;
  if (!L.length) C.innerHTML = `<header><h2 tabindex="-1" autofocus>Tu carrito</h2><button class="cx" data-cierra aria-label="Cerrar">${ic('x')}</button></header><div class="cu"><div class="vacio"><b>Aún no llevas nada</b>Agrega productos y aquí armas tu pedido.</div><button class="b w" data-cierra data-ir="catalogo">Ver catálogo</button></div>`;
  else if (paso === 1) C.innerHTML = `<header><h2 tabindex="-1" autofocus>Tu carrito</h2><button class="cx" data-cierra aria-label="Cerrar">${ic('x')}</button></header><div class="cu">${L.map(({ c, p, i, v }, k) => `<div class="it">${foto(p, i)}<div><b>${esc(p.nombre)}</b><span>${esc(p.marca)}${c.op ? ' · ' + esc(c.op) : ''}</span><div class="cant"><button data-ci="${k}" data-d="-1" aria-label="Menos">−</button><b>${c.n}</b><button data-ci="${k}" data-d="1" aria-label="Más">+</button></div></div><div class="q">${v == null ? '<small>Precio por WhatsApp</small>' : Q(v * c.n)}<button class="x" data-ci="${k}" data-d="0">Quitar</button></div></div>`).join('')}</div><div class="pi">${pintaTot()}<button class="b w" id="sigue">Continuar con mis datos</button></div>`;
  else {
    const d = datos, A = Datos.ajustes;
    C.innerHTML = `<header><h2 tabindex="-1" autofocus>Datos de entrega</h2><button class="cx" data-cierra aria-label="Cerrar">${ic('x')}</button></header><div class="cu"><form id="pedido" novalidate><fieldset class="rad"><label><input type="radio" name="modo" value="envio"${d.modo !== 'parque' ? ' checked' : ''}><span><b>Envío a domicilio</b><small>A cualquier departamento</small></span><b>${Q(A.envio)}</b></label><label><input type="radio" name="modo" value="parque"${d.modo === 'parque' ? ' checked' : ''}><span><b>Entrega en Chimaltenango</b><small>${esc(A.parque)}</small></span><b>${A.envioParque ? Q(A.envioParque) : 'Sin costo'}</b></label></fieldset>
<label class="ca">Nombre completo<input class="in" name="nombre" id="d-nombre" autocomplete="name" value="${esc(d.nombre)}"><span class="er"></span></label>
<label class="ca">Número de teléfono<input class="in" name="tel" id="d-tel" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="5555 5555" value="${esc(d.tel)}"><span class="er"></span></label>
<div class="dos" id="lugar"${d.modo === 'parque' ? ' hidden' : ''}><label class="ca">Departamento<select name="dep" id="d-dep"><option value="">Elige</option>${DEP.map(x => `<option${x === d.dep ? ' selected' : ''}>${x}</option>`).join('')}</select><span class="er"></span></label><label class="ca">Municipio<input class="in" name="mun" id="d-mun" autocomplete="address-level2" value="${esc(d.mun)}"><span class="er"></span></label></div>
<label class="ca">Dirección real<textarea class="in" name="dir" id="d-dir" autocomplete="street-address" placeholder="Calle, número, zona o colonia y una referencia">${esc(d.dir)}</textarea><span class="er"></span></label>
<label class="ca">Nota (opcional)<input class="in" name="nota" id="d-nota" value="${esc(d.nota)}"></label></form></div>
<div class="pi"><div id="tots">${pintaTot()}</div><p class="nt">Al enviar se abre WhatsApp con tu pedido. Ahí te damos el número de cuenta para la transferencia.</p><a class="b w" id="envia" target="_blank" rel="noopener">Enviar pedido por WhatsApp</a><button class="x" id="atras" style="margin:12px auto 0;display:block;min-height:40px;color:var(--g)">Volver al carrito</button></div>`;
    armaEnlace();
  }
  if (C.querySelector('.cu')) C.querySelector('.cu').scrollTop = y;
}
function mensaje() {
  const t = totales(), d = datos;
  return [`*Pedido KM Suplementos*`, '', ...t.L.map(({ c, p, v }) => `• ${c.n} x ${p.marca} ${p.nombre}${c.op ? ` (${c.op})` : ''}: ${v == null ? 'precio por confirmar' : Q(v * c.n)}`), '', `Productos: ${Q(t.sub)}${t.falta ? ' + por confirmar' : ''}`, `${d.modo === 'parque' ? 'Entrega' : 'Envío'}: ${t.env ? Q(t.env) : 'sin costo'}`, `*Total: ${Q(t.tot)}${t.falta ? ' + productos por confirmar' : ''}*`, '', `*Datos del cliente*`, `Nombre: ${d.nombre}`, `Teléfono: ${d.tel}`, d.modo === 'parque' ? `Entrega: ${Datos.ajustes.parque}` : `Envío a: ${d.mun}, ${d.dep}`, `Dirección: ${d.dir}`, ...(d.nota ? [`Nota: ${d.nota}`] : []), '', `Quedo pendiente del número de cuenta para hacer la transferencia.`].join('\n');
}
const armaEnlace = () => { const a = $('#envia'); if (a) a.href = wa(mensaje()); };
function valida() {
  const d = datos, e = {}; if ((d.nombre || '').trim().length < 5) e.nombre = 'Escribe tu nombre y apellido.'; if (!/^(502)?[2-7]\d{7}$/.test((d.tel || '').replace(/\D/g, ''))) e.tel = 'Escribe un número de 8 dígitos.';
  if (d.modo !== 'parque') { if (!d.dep) e.dep = 'Elige el departamento.'; if (!(d.mun || '').trim()) e.mun = 'Escribe el municipio.'; } if ((d.dir || '').trim().length < 8) e.dir = 'Escribe la dirección completa.';
  ['nombre', 'tel', 'dep', 'mun', 'dir'].forEach(k => { const f = $('#d-' + k); f.closest('label').querySelector('.er').textContent = e[k] || ''; f.setAttribute('aria-invalid', !!e[k]); });
  const k = Object.keys(e)[0]; if (k) $('#d-' + k).focus(); return !k;
}

/* ---------- Búsqueda en pantalla completa ---------- */
function pintaRes(t) {
  const b = busca(t); $('#res').innerHTML = !b ? `<p style="color:var(--g)">Búsquedas frecuentes</p><div class="suge">${['Proteína Dragon Pharma', 'Creatina', 'Pre entreno', 'ISO100', 'Quemador', 'Omega 3', 'Colágeno', 'Ganador de peso'].map(s => `<button class="chip" data-s="${s}">${s}</button>`).join('')}</div>`
    : (b.exacta ? '' : b.lista.length ? '<p style="color:var(--g)">No hay coincidencia exacta. Esto es lo más parecido:</p>' : '') + (b.lista.slice(0, 30).map(p => `<button class="ri" data-ver="${esc(p.id)}">${foto(p)}<span><b style="color:var(--t);font-size:17px">${esc(p.nombre)}</b>${esc(p.marca)} · ${esc(Datos.cat(p.cat).nombre)}</span>${precio(p)}</button>`).join('') || `<div class="vacio"><b>No lo encontramos</b>Escríbenos y vemos si te lo conseguimos.<br><br><a class="b" target="_blank" rel="noopener" href="${wa('Hola KM Suplementos, busco: ' + t)}">Preguntar por WhatsApp</a></div>`);
}

/* ---------- Pre entrenos ---------- */
const PRES = [
  { id: 'venom-inferno', t: 'Venom Inferno', d: 'El más bravo de Dragon Pharma, ahora con sabores mexicanos. Estimulante muy alto: no es para empezar.', s: [['Sandillada', 'x-sandillada', '#c2184a'], ['Mangonada', 'x-mangonada', '#d99a00'], ['Pepino limón chamoy', 'x-pepino', '#6fa012'], ['Tamarindo chamoy', 'x-tamarindo', '#a34a14']] },
  { id: 'psychotic', t: 'Psychotic', d: 'Energía y enfoque de Insane Labz para entrenos pesados. 35 servicios por frasco. Lleva estimulantes fuertes.', s: [['Blue Raspberry', 'x-psychotic', '#0f7fd1'], ['Gummy Candy', 'x-psychotic', '#8a2be0'], ['Cotton Candy', 'x-psychotic', '#e0479a'], ['Cherry Limeade', 'x-psychotic', '#c01822'], ['Blueberry Lemonade (Summer Series)', 'x-r-psyblue', '#2f55d9']] },
  { id: 'mr-veinz', t: 'Mr. Veinz', d: 'Puro bombeo, cero estimulantes. Entrena de noche y duerme tranquilo.', s: [['Jacked Grapes', 'x-veinz', '#7a2be0'], ['Pepino limón', 'x-r-veinzpep', '#6fa012']] },
  { id: 'bum', t: 'CBUM Thavage', d: 'El pre entreno de la línea CBUM: energía, bombeo y buen sabor.', s: [['Dragon Fruit', 'x-bum', '#e0218a']] },
  { id: 'ryse', t: 'RYSE Loaded', d: 'Enfoque y bombeo con sabores de dulces conocidos. 30 servicios por bote.', s: [['Tropical Punch', 'x-r-ryse4', '#1f8fe0'], ['Grape', 'x-r-ryse2', '#7a2be0'], ['Mango Chile', 'x-r-ryse3', '#e0901a'], ['Orange Cream', 'x-r-ryse5', '#e8791a'], ['Blueberry Lemonade', 'x-r-ryse6', '#2fa3d9'], ['Freedom Rocks', 'x-r-ryse1', '#c4202c']] },
  { id: 'yeah-buddy', t: 'Yeah Buddy', d: 'El de Ronnie Coleman: 420 mg de cafeína por medida. Solo si ya toleras bien los estimulantes.', s: [['Mango Pineapple', 'x-r-yeah', '#2a5fe0']] },
  { id: 'venom', t: 'Venom', d: 'El Venom de siempre, con energía y enfoque para todos los días de entreno. 30 servicios.', s: [['Mango', 'x-r-venom', '#e0701a']] }
];
$('#pres').innerHTML = PRES.map((p, i) => `<section class="ven${i % 2 ? ' inv' : ''}" data-pre="${i}" style="--c:${p.s[0][2]}"><video data-v="humo" muted loop playsinline></video><div class="an"><div class="tx"><h2>${p.t}</h2><p>${p.d}</p><div class="sab">${p.s.map((v, k) => `<button data-v-s="${k}" aria-pressed="${!k}">${v[0]}</button>`).join('')}</div><div class="bs"><button class="b" data-pre-mas>Agregar al carrito</button><button class="b l" data-pre-ver>Ver detalles</button></div></div><div class="jar">${[...new Set(p.s.map(v => v[1]))].map((m, k) => `<img src="img/${m}.webp" data-m="${m}" alt="${p.t}" class="${k ? '' : 'on'}" loading="lazy">`).join('')}</div></div></section>`).join('');
function sabor(sec, i) { const p = PRES[sec.dataset.pre], m = p.s[i][1]; sec.querySelectorAll('.jar img').forEach(g => { const on = g.dataset.m === m; g.classList.toggle('sale', g.classList.contains('on') && !on); g.classList.toggle('on', on); if (on && !quieto) g.animate([{ scale: .94 }, { scale: 1.03, offset: .5 }, { scale: 1 }], { duration: 520, easing: 'ease-out' }); }); sec.dataset.s = i; sec.style.setProperty('--c', p.s[i][2]); sec.querySelectorAll('.sab button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); }
document.querySelectorAll('#pres video').forEach(v => { const n = 'humo' + (movil ? '-m' : ''); v.poster = `img/${n}.webp`; v.src = `vid/${n}.mp4`; v.preload = 'none'; vv.observe(v); });

/* ---------- Eventos ---------- */
const irCat = () => $('#catalogo').scrollIntoView();
document.addEventListener('click', e => {
  const c = s => e.target.closest(s); let t;
  if (t = c('[data-abre]')) { const d = $('#' + t.dataset.abre); if (d.id === 'carrito') { paso = 1; pintaCarro(); } d.showModal(); if (d.id === 'buscar') { $('#qq').value = ''; pintaRes(''); $('#qq').focus(); } }
  else if (t = c('[data-cierra]')) { t.closest('dialog').close(); if (t.dataset.ir) irCat(); }
  else if (t = c('[data-mas]')) agrega(t.dataset.mas, null, 1, t.closest('.tar').querySelector('.foto'));
  else if (t = c('[data-ver]')) abreFicha(t.dataset.ver);
  else if (t = c('[data-obj]')) { Object.assign(F, { obj: t.dataset.obj, q: '', cat: '', mar: '', n: 24 }); $('#q').value = ''; pinta(); irCat(); }
  else if (t = c('.chip[data-o]')) { F.obj = t.dataset.o; F.n = 24; pintaReja(); }
  else if (t = c('.chip[data-s]')) { $('#qq').value = t.dataset.s; pintaRes(t.dataset.s); }
  else if (t = c('[data-op]')) { sel.i = +t.dataset.op; pintaFicha(); }
  else if (t = c('#ficha [data-n]')) { sel.n = Math.max(1, Math.min(20, sel.n + +t.dataset.n)); $('#ficha .cant b').textContent = sel.n; }
  else if (c('#agrega')) { const o = $('#ficha .foto'); agrega(sel.p.id, sel.p.o?.[sel.i]?.[0] ?? '', sel.n, null); $('#ficha').close(); vuela(o); avisa(`${sel.p.nombre} agregado`); }
  else if (t = c('[data-ci]')) { const l = lineasCarro()[t.dataset.ci], d = +t.dataset.d; d ? l.c.n += d : l.c.n = 0; carro = carro.filter(x => x.n > 0); pone('km-carro', carro); cuentaCarro(); pintaCarro(); }
  else if (c('#sigue')) { paso = 2; pintaCarro(); $('.cu').scrollTop = 0; } else if (c('#atras')) { paso = 1; pintaCarro(); }
  else if (c('#envia')) { if (!valida()) e.preventDefault(); else armaEnlace(); }
  else if (t = c('[data-riel]')) { const r = $('#top'); r.scrollBy({ left: t.dataset.riel * r.clientWidth * .7, behavior: 'smooth' }); }
  else if (t = c('[data-v-s]')) sabor(t.closest('.ven'), +t.dataset.vS);
  else if (t = c('[data-pre-ver]')) { const v = t.closest('.ven'); abreFicha(PRES[v.dataset.pre].id, +(v.dataset.s || 0)); }
  else if (t = c('[data-pre-mas]')) { const v = t.closest('.ven'), p = PRES[v.dataset.pre]; agrega(p.id, p.s[+(v.dataset.s || 0)][0], 1, v.querySelector('.jar img.on')); }
  else if (c('#vermas')) { F.n += 24; pintaReja(); } else if (c('#qx')) { F.q = $('#q').value = ''; pintaReja(); $('#q').focus(); }
  else if (e.target.matches?.('dialog') && e.target.id !== 'edita') { const r = e.target.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close(); }
});
$('#q').addEventListener('input', e => { F.q = e.target.value; F.n = 24; pintaReja(); }); $('#qq').addEventListener('input', e => pintaRes(e.target.value));
$('#fcat').onchange = e => { F.cat = e.target.value; F.n = 24; pintaReja(); }; $('#fmar').onchange = e => { F.mar = e.target.value; F.n = 24; pintaReja(); }; $('#ford').onchange = e => { F.ord = e.target.value; pintaReja(); };
$('#carrito').addEventListener('input', e => { const f = e.target; if (!f.name) return; datos[f.name] = f.value; pone('km-datos', datos); if (f.name === 'modo') { $('#lugar').hidden = f.value === 'parque'; $('#tots').innerHTML = pintaTot(); } armaEnlace(); });
$('#carrito').addEventListener('submit', e => e.preventDefault());
$('#top').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); e.currentTarget.scrollBy({ left: d * 310, behavior: 'smooth' }); } });
addEventListener('claude:export', e => e.detail.setRows('#reja', Datos.productos.map(p => ({ Marca: p.marca, Producto: p.nombre, Categoría: Datos.cat(p.cat).nombre, Precio: p.precio == null ? 'Por WhatsApp' : Q(p.precio) }))));
