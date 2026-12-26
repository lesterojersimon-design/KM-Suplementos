// Base de datos de la tienda: archivos JSON privados en Vercel Blob.
import { get, head, put, BlobPreconditionFailedError, BlobNotFoundError } from '@vercel/blob';

export const COLECCIONES = ['productos', 'categorias', 'objetivos', 'ajustes'];
const TIENDA = 'datos/tienda.json', ACCESO = 'privado/acceso.json', INTENTOS = 'privado/intentos.json';

// La huella (etag) se pide aparte con head(): la que trae get() puede venir marcada como "débil" (W/)
// cuando el archivo llega comprimido, y con esa la escritura siempre se rechaza.
async function lee(ruta, conHuella) {
  let etag = null;
  if (conHuella) { try { etag = (await head(ruta)).etag; } catch (e) { if (!(e instanceof BlobNotFoundError)) throw e; return { datos: null, etag: null }; } }
  const r = await get(ruta, { access: 'private', useCache: false, headers: { 'Accept-Encoding': 'identity' } });
  if (!r || r.statusCode !== 200) return { datos: null, etag: null };
  return { datos: JSON.parse(await new Response(r.stream).text()), etag: etag || String(r.blob.etag).replace(/^W\//, '') };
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
    const { datos, etag } = await lee(TIENDA, true), nuevo = { ...Object.fromEntries(COLECCIONES.map(c => [c, {}])), ...(datos || {}) };
    nuevo[col] = { ...nuevo[col], [doc.id]: doc };
    try { await escribe(TIENDA, nuevo, etag); return; }
    catch (e) { if (!(e instanceof BlobPreconditionFailedError) && !/already exists/i.test(e.message)) throw e; console.warn('guardado en conflicto, reintento', i + 1, e.message); await new Promise(r => setTimeout(r, 200 * (i + 1))); }
  }
  throw new Error('conflicto');
}

export const acceso = () => lee(ACCESO, true);
export const guardaAcceso = (datos, etag) => escribe(ACCESO, datos, etag);
export const intentos = () => lee(INTENTOS, true);
export const guardaIntentos = (datos, etag) => escribe(INTENTOS, datos, etag);

export async function guardaFoto(id, cuerpo, tipo) {
  try { await put(`fotos/${id}`, cuerpo, { access: 'private', contentType: tipo, allowOverwrite: false, cacheControlMaxAge: 31536000 }); }
  catch (e) { if (!/already exists/i.test(e.message)) throw e; }
}
export const foto = id => get(`fotos/${id}`, { access: 'private' });
