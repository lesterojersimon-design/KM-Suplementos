/* Humo en vivo: un solo lienzo fijo detrás de toda la página.
   Humo.color(hex) cambia el tono, Humo.golpe() lo hace estallar, Humo.nivel(n) sube o baja la fuerza. */
const Humo = (() => {
  const nada = { color() {}, golpe() {}, nivel() {}, tapa() {}, luz() {} };
  const c = document.getElementById('humo'), lento = matchMedia('(prefers-reduced-motion:reduce)').matches, cel = matchMedia('(max-width:760px)').matches;
  const g = c.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
  if (!g) { document.documentElement.classList.add('sin-gl'); return nada; }
  const FS = `precision highp float;uniform vec2 R,M,L;uniform vec3 C;uniform float T,B,N,S;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float F(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.62,1.18,-1.18,1.62)*p+7.3;a*=.5;}return s;}
void main(){vec2 p=(gl_FragCoord.xy*2.-R)/min(R.x,R.y),o=p;
vec2 d=p-L;float l=length(d);p-=normalize(d+1e-4)*B*.55*exp(-l*1.1);
vec2 e=p-M;float m=exp(-dot(e,e)*5.);p+=vec2(-e.y,e.x)*m*.7;p.y-=S;
vec2 q=vec2(F(p*.95+vec2(0,-T*.07)),F(p*.95+vec2(5.2,1.3+T*.05)));
vec2 w=p*1.15+q*2.6+vec2(0,-T*.11);float a=F(w);
float z=smoothstep(.36,.86,a+.22*(q.x-.35));
vec2 u=normalize(L-o+1e-4)*.16;float b=F(w+u);float k=clamp((a-b)*3.2+.45,0.,1.3);
float f=exp(-l*l*.34);float ha=exp(-l*l*1.5);
vec3 os=C*.16,cl=mix(C*1.15,vec3(1.),.1+.16*z*k);
vec3 x=mix(os,cl,k)*z*(.24+1.15*f+B*1.3*exp(-l*1.4));
x+=C*ha*.2*(.6+z);x*=N;x=x/(1.+x*.35);
x+=(h(gl_FragCoord.xy+fract(T))-.5)/160.;gl_FragColor=vec4(max(x,0.)+.012,1);}`;
  const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.warn(g.getShaderInfoLog(o)); return o; };
  const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}')); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(p);
  if (!g.getProgramParameter(p, g.LINK_STATUS)) { document.documentElement.classList.add('sin-gl'); return nada; }
  g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, 'a'); g.vertexAttribPointer(g.getAttribLocation(p, 'a'), 2, g.FLOAT, false, 0, 0);
  const U = Object.fromEntries([...'RMLCTBNS'].map(k => [k, g.getUniformLocation(p, k)]));
  let W, H, W0 = 0, area = cel ? 62000 : 190000;
  const mide = () => { if (innerWidth === W0 && cel) return; W0 = innerWidth; const r = c.clientWidth / c.clientHeight; H = Math.round(Math.sqrt(area / r)); W = Math.round(H * r); c.width = W; c.height = H; g.viewport(0, 0, W, H); };
  mide(); addEventListener('resize', () => { mide(); if (lento) pinta(9000); });
  const hex = s => [1, 3, 5].map(i => (parseInt(s.slice(i, i + 2), 16) / 255) ** 1.5);
  let C = hex('#c2184a'), Cd = C, N = .0, Nd = 1, B = 0, mx = 9, my = 9, Mx = 9, My = 9, lx = 0, ly = .1, Lx = 0, Ly = .1, S = 0, tapado = false, roto = false;
  const pt = (x, y) => { const m = Math.min(innerWidth, innerHeight); return [(x * 2 - innerWidth) / m, (innerHeight - y * 2) / m]; };
  if (!cel) addEventListener('pointermove', e => { [Mx, My] = pt(e.clientX, e.clientY); if (mx > 8) { mx = Mx; my = My; } }, { passive: true });
  let ant = 0, len = 0, cuadros = 0;
  function pinta(t, dt = .033) {
    const s = k => 1 - Math.exp(-k * dt); C = C.map((v, i) => v + (Cd[i] - v) * s(3.4)); N += (Nd - N) * s(2); B *= Math.exp(-2.2 * dt); mx += (Mx - mx) * s(3); my += (My - my) * s(3); lx += (Lx - lx) * s(2.6); ly += (Ly - ly) * s(2.6); S += (scrollY / innerHeight * .5 - S) * s(4);
    if (lento) { C = Cd; N = Nd; lx = Lx; ly = Ly; }
    g.uniform2f(U.R, W, H); g.uniform2f(U.M, mx, my); g.uniform2f(U.L, lx, ly); g.uniform3fv(U.C, C); g.uniform1f(U.T, t / 1000 + 20); g.uniform1f(U.B, B); g.uniform1f(U.N, N); g.uniform1f(U.S, S); g.drawArrays(g.TRIANGLES, 0, 3);
  }
  function paso(t) {
    requestAnimationFrame(paso); if (tapado || roto || document.hidden || t - ant < 30) return;
    if (ant && t - ant < 400) { len += t - ant; if (++cuadros === 40) { if (len / 40 > 46 && area > 22000) { area *= .6; W0 = 0; mide(); } len = cuadros = 0; } }
    const dt = Math.min(.25, (t - ant) / 1000 || .03); ant = t; pinta(t, dt);
  }
  c.addEventListener('webglcontextlost', () => { roto = true; document.documentElement.classList.add('sin-gl'); });
  lento ? pinta(9000) : requestAnimationFrame(paso);
  const ya = () => lento && pinta(9000);
  return { color: s => { Cd = hex(s); ya(); }, golpe: (f = 1) => { if (!lento) B = f; }, nivel: n => { Nd = n; ya(); }, tapa: b => { tapado = b; }, luz: (x, y) => { [Lx, Ly] = pt(x, y); ya(); } };
})();
