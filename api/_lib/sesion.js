// Clave del panel y sesión. La clave nunca se guarda: solo su huella (scrypt).
import { createHash, createHmac, randomBytes, scrypt as sc, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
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
export function dentro(a, cabecera, ahora = Date.now()) {
  const v = (cabecera || '').split(/;\s*/).find(c => c.startsWith(COOKIE + '='))?.slice(COOKIE.length + 1); if (!a || !v) return false;
  const [t, f] = v.split('.'); return /^\d+$/.test(t) && +t > ahora && !!f && igual(f, firma(a, t));
}

// Freno a quien pruebe claves: 8 fallos por dirección cada 10 minutos.
const fallos = new Map();
export const frenado = ip => { const f = fallos.get(ip); return !!f && f.n >= 8 && Date.now() - f.t < 6e5; };
export const fallo = ip => { const f = fallos.get(ip); if (!f || Date.now() - f.t > 6e5) fallos.set(ip, { n: 1, t: Date.now() }); else f.n++; if (fallos.size > 5000) fallos.clear(); };

export const json = (d, status = 200, h = {}) => new Response(JSON.stringify(d), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...h } });
export const mismoSitio = req => { const o = req.headers.get('origin'); try { return !!o && new URL(o).host === (req.headers.get('x-forwarded-host') || req.headers.get('host') || new URL(req.url).host); } catch { return false; } };
