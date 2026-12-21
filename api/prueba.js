import { put, get, del } from '@vercel/blob';
export async function GET() {
  const r = 'prueba/x.json', L = [], O = { access: 'private', contentType: 'application/json', cacheControlMaxAge: 60 };
  try {
    await del(r).catch(() => {}); L.push(['nuevo', (await get(r, { access: 'private', useCache: false }))?.statusCode ?? null]);
    await put(r, '{"n":1}', { ...O, allowOverwrite: false });
    for (let i = 2; i < 5; i++) { const g = await get(r, { access: 'private', useCache: false }), t = await new Response(g.stream).text(); L.push([t, g.blob.etag]); await put(r, `{"n":${i}}`, { ...O, allowOverwrite: true, ifMatch: g.blob.etag }); }
    try { await put(r, '9', { ...O, allowOverwrite: true, ifMatch: '"viejo"' }); L.push('MAL'); } catch (e) { L.push([e.constructor.name, e.message]); }
    try { await put(r, '9', { ...O, allowOverwrite: false }); L.push('MAL'); } catch (e) { L.push([e.constructor.name, e.message]); }
    await put('prueba/f.webp', Buffer.from('RIFF'), { access: 'private', contentType: 'image/webp', allowOverwrite: false }).catch(e => L.push(e.message)); const f = await get('prueba/f.webp', { access: 'private' }); L.push([f.statusCode, await new Response(f.stream).text()]);
    await del([r, 'prueba/f.webp']);
  } catch (e) { L.push(String(e.stack)); } return Response.json(L);
}
