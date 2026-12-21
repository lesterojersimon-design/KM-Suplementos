import { createHash } from 'node:crypto';
import { acceso, foto, guardaFoto } from './_lib/almacen.js';
import { clase } from './_lib/valida.js';
import { dentro, json, mismoSitio } from './_lib/sesion.js';
const TIPO = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg' };

export async function GET(req) {
  const id = new URL(req.url).searchParams.get('id') || ''; if (!/^[a-f0-9]{40}\.(webp|png|jpg)$/.test(id)) return json({ error: 'Foto no válida.' }, 400);
  const r = await foto(id); if (!r || r.statusCode !== 200) return json({ error: 'No existe.' }, 404);
  return new Response(r.stream, { headers: { 'Content-Type': TIPO[id.split('.')[1]], 'Cache-Control': 'public, max-age=31536000, immutable', 'Vercel-CDN-Cache-Control': 'max-age=31536000' } });
}
export async function POST(req) {
  if (!mismoSitio(req)) return json({ error: 'Origen no permitido.' }, 403);
  if (!dentro((await acceso()).datos, req.headers.get('cookie'))) return json({ error: 'Tu sesión venció. Entra otra vez.' }, 401);
  const b = Buffer.from(await req.arrayBuffer()); if (!b.length || b.length > 4e6) return json({ error: 'La foto pesa demasiado.' }, 413);
  const t = clase(b); if (!t) return json({ error: 'Usa una foto JPG, PNG o WebP.' }, 415);
  const id = createHash('sha256').update(b).digest('hex').slice(0, 40) + '.' + t;
  try { await guardaFoto(id, b, TIPO[t]); return json({ url: '/api/foto?id=' + id }); } catch (e) { console.error('foto', e); return json({ error: 'No se pudo guardar la foto.' }, 503); }
}
