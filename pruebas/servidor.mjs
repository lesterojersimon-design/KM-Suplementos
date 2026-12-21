// Servidor local con la base de datos en memoria:  node pruebas/servidor.mjs
import './registro.mjs'; import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { createHash } from 'node:crypto'; import { extname } from 'node:path';
process.env.PANEL_CORREO ??= 'prueba@km.gt'; process.env.ACTIVACION_SHA256 ??= createHash('sha256').update('PRUEBA').digest('hex');
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' }, raiz = new URL('..', import.meta.url);
createServer(async (q, r) => {
  const u = new URL(q.url, 'http://' + q.headers.host);
  try {
    if (/^\/api\/[a-z]+$/.test(u.pathname)) {
      const m = await import(`../api/${u.pathname.slice(5)}.js`), b = []; for await (const c of q) b.push(c);
      const s = await m[q.method](new Request(u, { method: q.method, headers: q.headers, body: q.method === 'POST' ? Buffer.concat(b) : undefined })), h = Object.fromEntries(s.headers); if (h['set-cookie']) h['set-cookie'] = h['set-cookie'].replace(' Secure;', '');
      r.writeHead(s.status, h); return r.end(Buffer.from(await s.arrayBuffer()));
    }
    const p = u.pathname === '/' ? '/index.html' : u.pathname, d = await readFile(new URL('.' + p, raiz)); r.writeHead(200, { 'Content-Type': T[extname(p)] || 'application/octet-stream' }); r.end(d);
  } catch (e) { r.writeHead(e.code === 'ENOENT' ? 404 : 500); r.end(String(e)); }
}).listen(process.env.PORT || 8130);
