// Clave del panel y sesión. La clave nunca se guarda: solo su huella (scrypt).
import { createHash, createHmac, randomBytes, scrypt as sc, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { intentos, guardaIntentos } from './almacen.js';
const scrypt = promisify(sc), DIAS = 30, COOKIE = 'km_panel';

export const huella = t => createHash('sha256').update(String(t)).digest('hex');
export const igual = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && timingSafeEqual(x, y); };
export async function creaAcceso(clave) {
  const sal = randomBytes(16).toString('hex');
  return { sal, hash: (await scrypt(clave, sal, 64)).toString('hex'), secreto: randomBytes(32).toString('hex') };
}
export const claveCorrecta = async (a, clave) => igual((await scrypt(String(clave), a.sal, 64)).toString('hex'), a.hash);

const firma = (a, t) => createHmac('sha256', a.secreto).update(t).digest('hex');
export const cookieNueva = (a, ahora = Date.now()) => { const t = String(ahora + DIAS * 864e5); return `${COOKIE}=${t}.${firma(a, t)}; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=${DIAS * 86400}`; };
export const cookieFuera = `${COOKIE}=; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
// Marca de la sesión (su vencimiento), para poder anularla al cerrar sesión.
export const marca = cabecera => (cabecera || '').split(/;\s*/).find(c => c.startsWith(COOKIE + '='))?.slice(COOKIE.length + 1).split('.')[0];
export function dentro(a, cabecera, ahora = Date.now()) {
  const v = (cabecera || '').split(/;\s*/).find(c => c.startsWith(COOKIE + '='))?.slice(COOKIE.length + 1); if (!a || !v) return false;
  const [t, f] = v.split('.'); return /^\d+$/.test(t) && +t > ahora && !!f && igual(f, firma(a, t)) && !(a.cerradas || []).includes(t);
}

// Freno a quien pruebe claves. Se guarda en la base de datos, así vale en todos los servidores de Vercel:
// 5 fallos desde una misma conexión, o 40 en total, bloquean la entrada 15 minutos.
const VENTANA = 15 * 6e4, POR_IP = 5, TOTAL = 40;
const vigentes = (d, ahora) => Object.fromEntries(Object.entries(d?.ip || {}).filter(([, f]) => ahora - f.t < VENTANA));
export async function frenado(ip, ahora = Date.now()) {
  const { datos } = await intentos(), ips = vigentes(datos, ahora);
  if ((ips[ip]?.n || 0) >= POR_IP) return true;
  return Object.values(ips).reduce((s, f) => s + f.n, 0) >= TOTAL;
}
export async function fallo(ip, ahora = Date.now()) {
  for (let i = 0; i < 3; i++) {
    const { datos, etag } = await intentos(), ips = vigentes(datos, ahora), f = ips[ip];
    ips[ip] = f ? { n: f.n + 1, t: f.t } : { n: 1, t: ahora };
    try { await guardaIntentos({ ip: ips }, etag); return; } catch (e) { /* otro intento guardó a la vez: se repite */ }
  }
}
export async function limpiaFallos(ip, ahora = Date.now()) {
  const { datos, etag } = await intentos(); if (!datos?.ip?.[ip]) return;
  const ips = vigentes(datos, ahora); delete ips[ip]; try { await guardaIntentos({ ip: ips }, etag); } catch (e) {}
}

export const json = (d, status = 200, h = {}) => new Response(JSON.stringify(d), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...h } });
export const mismoSitio = req => { const o = req.headers.get('origin'); try { return !!o && new URL(o).host === (req.headers.get('x-forwarded-host') || req.headers.get('host') || new URL(req.url).host); } catch { return false; } };
