import { acceso, COLECCIONES, guardaDoc, tienda } from './_lib/almacen.js';
import { revisa } from './_lib/valida.js';
import { dentro, json, mismoSitio } from './_lib/sesion.js';

export async function GET(req) {
  try {
    const fresco = new URL(req.url).searchParams.has('panel');
    return json(await tienda(), 200, fresco ? {} : { 'Cache-Control': 'public, max-age=0, must-revalidate', 'Vercel-CDN-Cache-Control': 'max-age=45, stale-while-revalidate=86400' });
  } catch (e) { console.error('datos', e); return json({ error: 'Base de datos no disponible.' }, 503); }
}

export async function POST(req) {
  if (!mismoSitio(req)) return json({ error: 'Origen no permitido.' }, 403);
  if (!dentro((await acceso()).datos, req.headers.get('cookie'))) return json({ error: 'Tu sesión venció. Entra otra vez.' }, 401);
  const { col, doc } = await req.json().catch(() => ({})), mal = revisa(col, doc); if (mal) return json({ error: mal }, 400);
  try { await guardaDoc(col, doc); return json({ ok: true }); }
  catch (e) { console.error('guarda', e); return json({ error: e.message === 'conflicto' ? 'Otro dispositivo está guardando. Intenta de nuevo.' : 'No se pudo guardar en la base de datos.' }, 503); }
}
