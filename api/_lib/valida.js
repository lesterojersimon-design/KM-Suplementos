// Revisión de lo que llega del panel antes de guardarlo.
import { COLECCIONES } from './almacen.js';

const IMG = /^(img\/[\w.-]+|\/api\/foto\?id=[a-f0-9]{40}\.(webp|png|jpg))$/;
export function revisa(col, d) {
  if (!COLECCIONES.includes(col) || !d || typeof d !== 'object' || Array.isArray(d)) return 'Datos no válidos.';
  if (typeof d.id !== 'string' || !/^[a-z0-9][a-z0-9-]{0,79}$/.test(d.id) || (col === 'ajustes' && d.id !== 'general')) return 'Identificador no válido.';
  if (JSON.stringify(d).length > 40000) return 'El texto es demasiado largo.';
  if (d.img && !IMG.test(d.img)) return 'La foto no se subió bien.';
  if (d.o != null && (!Array.isArray(d.o) || d.o.some(o => !Array.isArray(o) || (o[3] && !IMG.test(o[3]))))) return 'Las opciones no son válidas.';
  for (const k of ['c', 'color']) if (d[k] && !/^#[0-9a-f]{6}$/i.test(d[k])) return 'Color no válido.';
  for (const k of ['precio', 'antes', 'envio', 'envioParque']) if (d[k] != null && !(typeof d[k] === 'number' && d[k] >= 0 && d[k] < 1e6)) return 'Precio no válido.';
  if (col === 'ajustes' && !/^\d{8,15}$/.test(d.whatsapp || '')) return 'Revisa el número de WhatsApp.';
  if (['productos', 'categorias', 'objetivos'].includes(col) && !d.borrado && !String(d.nombre || '').trim()) return 'Falta el nombre.';
  return null;
}

export const clase = b => b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP' ? 'webp' : b.subarray(0, 8).toString('hex') === '89504e470d0a1a0a' ? 'png' : b.subarray(0, 3).toString('hex') === 'ffd8ff' ? 'jpg' : null;
