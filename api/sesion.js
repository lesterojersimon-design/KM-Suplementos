import { acceso, guardaAcceso } from './_lib/almacen.js';
import { claveCorrecta, cookieFuera, cookieNueva, creaAcceso, dentro, fallo, frenado, huella, igual, json, mismoSitio } from './_lib/sesion.js';

export async function GET(req) {
  const { datos } = await acceso(); return json({ creado: !!datos, dentro: dentro(datos, req.headers.get('cookie')) });
}
const correoOk = c => { const e = (process.env.PANEL_CORREO || '').trim().toLowerCase(); return !!e && igual(String(c || '').trim().toLowerCase(), e); };
export async function POST(req) {
  if (!mismoSitio(req)) return json({ error: 'Origen no permitido.' }, 403);
  const ip = req.headers.get('x-real-ip') || 'x', b = await req.json().catch(() => ({})), larga = c => typeof c === 'string' && c.length >= 10 && c.length <= 200;
  if (b.accion === 'salir') return json({ ok: true }, 200, { 'Set-Cookie': cookieFuera });
  if (frenado(ip)) return json({ error: 'Demasiados intentos. Espera 10 minutos.' }, 429);
  const { datos: a, etag } = await acceso();
  if (b.accion === 'crear') {
    if (a) return json({ error: 'El panel ya tiene clave. Entra con ella.' }, 409);
    const h = process.env.ACTIVACION_SHA256; if (!h) return json({ error: 'Falta configurar el código de activación.' }, 503);
    if (!igual(huella(String(b.codigo || '').trim().toUpperCase()), h)) { fallo(ip); return json({ error: 'El código de activación no coincide.' }, 401); }
    if (!correoOk(b.correo)) { fallo(ip); return json({ error: 'Ese correo no tiene acceso al panel.' }, 401); }
    if (!larga(b.clave)) return json({ error: 'La clave debe tener al menos 10 caracteres.' }, 400);
    const n = await creaAcceso(b.clave); await guardaAcceso(n, null); return json({ ok: true }, 200, { 'Set-Cookie': cookieNueva(n) });
  }
  if (!a) return json({ error: 'El panel aún no tiene clave.' }, 409);
  if (b.accion === 'entrar') {
    const bien = await claveCorrecta(a, String(b.clave || '').slice(0, 200)); if (!correoOk(b.correo) || !bien) { fallo(ip); return json({ error: 'El correo o la clave no son correctos.' }, 401); }
    return json({ ok: true }, 200, { 'Set-Cookie': cookieNueva(a) });
  }
  if (b.accion === 'cambiar') {
    if (!dentro(a, req.headers.get('cookie'))) return json({ error: 'Tu sesión venció. Entra otra vez.' }, 401);
    if (!await claveCorrecta(a, String(b.clave || '').slice(0, 200))) { fallo(ip); return json({ error: 'La clave actual no es correcta.' }, 401); }
    if (!larga(b.nueva)) return json({ error: 'La clave nueva debe tener al menos 10 caracteres.' }, 400);
    const n = await creaAcceso(b.nueva); await guardaAcceso(n, etag); return json({ ok: true }, 200, { 'Set-Cookie': cookieNueva(n) });
  }
  return json({ error: 'Acción desconocida.' }, 400);
}
