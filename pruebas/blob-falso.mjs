// Vercel Blob en memoria, solo para pruebas.
const M = new Map(); let n = 0;
export class BlobPreconditionFailedError extends Error {}
export async function get(p) { const x = M.get(p); return x ? { statusCode: 200, stream: new Blob([x.b]).stream(), blob: { etag: x.e, contentType: x.t } } : null; }
export async function put(p, b, o = {}) {
  const x = M.get(p); if (o.ifMatch && x?.e !== o.ifMatch) throw new BlobPreconditionFailedError('etag'); if (x && !o.allowOverwrite) throw new Error('This blob already exists');
  M.set(p, { b, e: String(++n), t: o.contentType }); return { pathname: p, etag: String(n) };
}
export const _M = M;
