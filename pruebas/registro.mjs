import { registerHooks } from 'node:module';
registerHooks({ resolve: (e, c, s) => e === '@vercel/blob' ? { url: new URL('./blob-falso.mjs', import.meta.url).href, shortCircuit: true } : s(e, c) });
