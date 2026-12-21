// Base de datos de la tienda: archivos JSON privados en Vercel Blob.
import { get, put, BlobPreconditionFailedError } from '@vercel/blob';

export const COLECCIONES = ['productos', 'categorias', 'objetivos', 'ajustes'];
const TIENDA = 'datos/tienda.json', ACCESO = 'privado/acceso.json';

async function lee(ruta) {
  const r = await get(ruta, { access: 'private', useCache: false });
  if (!r || r.statusCode !== 200) return { datos: null, etag: null };
  return { datos: JSON.parse(await new Response(r.stream).text()), etag: r.blob.etag };
}
const escribe = (ruta, datos, etag) => put(ruta, JSON.stringify(datos), {
  access: 'private', contentType: 'application/json', cacheControlMaxAge: 60,
  ...(etag ? { allowOverwrite: true, ifMatch: etag } : { allowOverwrite: false })
});

export async function tienda() {
  const { datos } = await lee(TIENDA);
  return Object.fromEntries(COLECCIONES.map(c => [c, datos?.[c] || {}]));
}

// Lee, cambia un solo documento y guarda. Si otro dispositivo guardó en medio, vuelve a intentar sobre lo nuevo.
export async function guardaDoc(col, doc) {
  for (let i = 0; i < 5; i++) {
    const { datos, etag } = await lee(TIENDA), nuevo = { ...Object.fromEntries(COLECCIONES.map(c => [c, {}])), ...(datos || {}) };
    nuevo[col] = { ...nuevo[col], [doc.id]: doc };
    try { await escribe(TIENDA, nuevo, etag); return; }
    catch (e) { if (!(e instanceof BlobPreconditionFailedError) && !/already exists/i.test(e.message)) throw e; await new Promise(r => setTimeout(r, 120 * (i + 1))); }
  }
  throw new Error('conflicto');
}

export const acceso = () => lee(ACCESO);
export const guardaAcceso = (datos, etag) => escribe(ACCESO, datos, etag);

export async function guardaFoto(id, cuerpo, tipo) {
  try { await put(`fotos/${id}`, cuerpo, { access: 'private', contentType: tipo, allowOverwrite: false, cacheControlMaxAge: 31536000 }); }
  catch (e) { if (!/already exists/i.test(e.message)) throw e; }
}
export const foto = id => get(`fotos/${id}`, { access: 'private' });
