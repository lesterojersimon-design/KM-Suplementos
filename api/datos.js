import { createHash } from 'node:crypto';
import { acceso, COLECCIONES, guardaDoc, tienda } from './_lib/almacen.js';
import { revisa } from './_lib/valida.js';
import { dentro, json, mismoSitio } from './_lib/sesion.js';

// Sin caché en Vercel: siempre se lee lo último guardado. La huella (ETag) evita volver a mandar lo mismo.
export async function GET(req) {
  try {
    const texto = JSON.stringify(await tienda()), etag = '"' + createHash('sha1').update(texto).digest('hex') + '"';
    const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache', 'Vercel-CDN-Cache-Control': 'no-store', ETag: etag };
    if ((req.headers.get('if-none-match') || '').split(',').some(x => x.trim().replace(/^W\//, '') === etag)) return new Response(null, { status: 304, headers: h });
    return new Response(texto, { status: 200, headers: h });
  } catch (e) { console.error('datos', e); return json({ error: 'Base de datos no disponible.' }, 503); }
}

export async function POST(req) {
  if (!mismoSitio(req)) return json({ error: 'Origen no permitido.' }, 403);
  if (!dentro((await acceso()).datos, req.headers.get('cookie'))) return json({ error: 'Tu sesión venció. Entra otra vez.' }, 401);
  const { col, doc } = await req.json().catch(() => ({})), mal = revisa(col, doc); if (mal) return json({ error: mal }, 400);
  try { await guardaDoc(col, doc); return json({ ok: true }); }
  catch (e) { console.error('guarda', e); return json({ error: e.message === 'conflicto' ? 'Otro dispositivo está guardando. Intenta de nuevo.' : 'No se pudo guardar en la base de datos.' }, 503); }
}
