// Particule procedurale: petale de sakura, fire de păr tăiat, scântei de oțel.
// WebGL2 cu quad-uri instanțiate + atlas rasterizat o singură dată; fallback Canvas 2D.
// Simularea rulează pe CPU (sute de particule, nu milioane), randarea pe GPU.

const ATLAS_CELL = 64;
// Formele (path-uri SVG în cutia 0..64) — rasterizate o singură dată în atlas.
const SHAPES = {
  petal: 'M32 4C44 14 52 28 48 44C45 54 38 60 32 60C26 60 19 54 16 44C12 28 20 14 32 4ZM32 4L29 13L32 11L35 13Z',
  hair: 'M30 2C33 18 35 34 33 62L31 62C33 34 31 18 28 2Z',
  spark: 'M32 0L36 26L64 32L36 38L32 64L28 38L0 32L28 26Z',
};
const KIND_INDEX = { petal: 0, hair: 1, spark: 2 };

function buildAtlas() {
  const c = document.createElement('canvas');
  c.width = ATLAS_CELL * 3; c.height = ATLAS_CELL;
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  Object.keys(SHAPES).forEach((k, i) => {
    g.save(); g.translate(i * ATLAS_CELL, 0);
    g.fill(new Path2D(SHAPES[k]), 'evenodd');
    g.restore();
  });
  return c;
}
let atlasCanvas = null;

const hex = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];

const VS = `#version 300 es
layout(location=0) in vec2 aQuad;
layout(location=1) in vec4 aPosRotSize; // x, y, rot, size (px)
layout(location=2) in vec4 aColor;      // rgb, alpha
layout(location=3) in vec2 aKindStretch;// kind, stretch
uniform vec2 uRes;
out vec2 vUv; out vec4 vColor;
void main(){
  float c = cos(aPosRotSize.z), s = sin(aPosRotSize.z);
  vec2 q = aQuad * vec2(aPosRotSize.w, aPosRotSize.w * aKindStretch.y);
  vec2 p = vec2(q.x*c - q.y*s, q.x*s + q.y*c) + aPosRotSize.xy;
  vec2 clip = p / uRes * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  vUv = vec2((aKindStretch.x + aQuad.x + 0.5) / 3.0, aQuad.y + 0.5);
  vColor = aColor;
}`;
const FS = `#version 300 es
precision mediump float;
in vec2 vUv; in vec4 vColor; uniform sampler2D uTex; out vec4 o;
void main(){ float a = texture(uTex, vUv).a * vColor.a; o = vec4(vColor.rgb * a, a); }`;

class GLRenderer {
  constructor(canvas) {
    const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: true, alpha: true });
    if (!gl) throw new Error('no webgl2');
    // GPU emulat software (SwiftShader/llvmpipe): Canvas 2D e mult mai ieftin
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const name = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '';
    if (/swiftshader|llvmpipe|software|basic render/i.test(name)) { gl.getExtension('WEBGL_lose_context')?.loseContext(); throw new Error('software gl'); }
    this.gl = gl;
    const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error('link');
    this.pr = pr; this.uRes = gl.getUniformLocation(pr, 'uRes');
    this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-.5, -.5, .5, -.5, -.5, .5, .5, .5]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.inst = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.inst);
    const stride = 10 * 4;
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, stride, 0); gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, stride, 16); gl.vertexAttribDivisor(2, 1);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, stride, 32); gl.vertexAttribDivisor(3, 1);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.data = new Float32Array(0);
  }
  draw(list, w, h) {
    const gl = this.gl;
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    if (!list.length) return;
    if (this.data.length < list.length * 10) this.data = new Float32Array(list.length * 10 * 2);
    const d = this.data;
    let i = 0;
    for (const p of list) {
      d[i++] = p.x; d[i++] = p.y; d[i++] = p.rot; d[i++] = p.size * p.flip;
      d[i++] = p.color[0]; d[i++] = p.color[1]; d[i++] = p.color[2]; d[i++] = p.alpha;
      d[i++] = p.kind; d[i++] = p.stretch * (p.flip ? 1 / Math.abs(p.flip) : 1);
    }
    gl.useProgram(this.pr); gl.bindVertexArray(this.vao);
    gl.uniform2f(this.uRes, w, h);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.inst);
    gl.bufferData(gl.ARRAY_BUFFER, d.subarray(0, i), gl.DYNAMIC_DRAW);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, list.length);
  }
}

class Canvas2DRenderer {
  constructor(canvas) {
    this.g = canvas.getContext('2d');
    this.tinted = new Map();
  }
  sprite(kind, color) {
    const key = kind + color.join();
    let c = this.tinted.get(key);
    if (!c) {
      c = document.createElement('canvas'); c.width = c.height = ATLAS_CELL;
      const g = c.getContext('2d');
      g.drawImage(atlasCanvas, kind * ATLAS_CELL, 0, ATLAS_CELL, ATLAS_CELL, 0, 0, ATLAS_CELL, ATLAS_CELL);
      g.globalCompositeOperation = 'source-in';
      g.fillStyle = `rgb(${color.map(v => Math.round(v * 255)).join(',')})`;
      g.fillRect(0, 0, ATLAS_CELL, ATLAS_CELL);
      this.tinted.set(key, c);
    }
    return c;
  }
  draw(list, w, h, dpr) {
    const g = this.g;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, w * dpr, h * dpr);
    for (const p of list) {
      g.setTransform(dpr, 0, 0, dpr, p.x * dpr, p.y * dpr);
      g.rotate(p.rot);
      g.scale(p.flip, p.stretch);
      g.globalAlpha = p.alpha;
      const s = p.size;
      g.drawImage(this.sprite(p.kind, p.color), -s / 2, -s / 2, s, s);
    }
    g.globalAlpha = 1;
  }
}

/**
 * Creează un sistem de particule pe un canvas.
 * @param {HTMLCanvasElement} canvas
 * @param {{ambient?: number, colors?: string[], kind?: 'petal'|'hair'|'spark', gravity?: number}} opts
 */
export function createParticles(canvas, opts = {}) {
  atlasCanvas ||= buildAtlas();
  let renderer;
  try { renderer = new GLRenderer(canvas); } catch {
    // un canvas care a cerut deja un context WebGL nu mai poate da 2D: folosim o copie curată
    const fresh = canvas.cloneNode(false);
    canvas.replaceWith(fresh);
    canvas = fresh;
    renderer = new Canvas2DRenderer(canvas);
  }
  const isGL = renderer instanceof GLRenderer;
  const small = matchMedia('(max-width: 767px)').matches;
  const ambientN = Math.round((opts.ambient || 0) * (small ? 0.5 : 1));
  const colors = (opts.colors || ['#F3EBDD']).map(hex);
  const list = [];
  let w = 0, h = 0, dpr = 1;
  let wind = 0, running = false, visible = false, raf = 0, last = 0, ambientOn = true;

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = r.width; h = r.height;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
  }

  function spawnAmbient(initial) {
    const scale = Math.max(0.6, w / 1507);
    list.push({
      ambient: true, kind: KIND_INDEX.petal,
      x: Math.random() * w * 1.2 - w * 0.1, y: initial ? Math.random() * h : -30,
      vx: (Math.random() - 0.3) * 0.6, vy: 0.5 + Math.random() * 0.9,
      rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.05,
      size: (14 + Math.random() * 16) * scale, stretch: 1, flip: 1, phase: Math.random() * 6.28,
      color: colors[(Math.random() * colors.length) | 0], alpha: 0.75 + Math.random() * 0.25, life: Infinity,
    });
  }

  function step(dt) {
    const g = opts.gravity ?? 0.25;
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      if (p.ambient) {
        p.phase += 0.03 * dt;
        p.x += (p.vx + Math.sin(p.phase) * 0.6 + wind) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.flip = Math.cos(p.phase * 1.3);   // „flutură” în 3D
        if (Math.abs(p.flip) < 0.15) p.flip = 0.15 * Math.sign(p.flip || 1);
        if (p.y > h + 40 || p.x < -80 || p.x > w + 80) {
          list.splice(i, 1);
          if (ambientOn) spawnAmbient(false);
        }
      } else {
        p.vy += g * p.grav * dt;
        p.vx *= Math.pow(p.drag, dt); p.vy *= Math.pow(p.drag, dt);
        p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        p.life -= dt;
        p.alpha = Math.max(0, Math.min(1, p.life / 20)) * p.a0;
        if (p.life <= 0 || p.y > h + 60) list.splice(i, 1);
      }
    }
  }

  function loop(t) {
    const dt = Math.min(3, (t - (last || t)) / 16.667);
    last = t;
    step(dt);
    renderer.draw(list, w, h, dpr);
    if (visible && (list.length || ambientOn && ambientN)) raf = requestAnimationFrame(loop);
    else { running = false; renderer.draw([], w, h, dpr); }
  }
  function start() {
    if (running || !visible) return;
    running = true; last = 0; raf = requestAnimationFrame(loop);
  }

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { if (!w) resize(); start(); }
    else { cancelAnimationFrame(raf); running = false; }
  });
  io.observe(canvas);
  addEventListener('resize', () => { resize(); });
  resize();
  for (let i = 0; i < ambientN; i++) spawnAmbient(true);

  return {
    isGL,
    /** vânt dependent de viteza scroll-ului (px/frame) */
    setWind(v) { wind = Math.max(-4, Math.min(4, v * 0.08)); },
    setAmbient(on) { ambientOn = on; if (on && visible) { while (list.filter(p => p.ambient).length < ambientN) spawnAmbient(true); start(); } },
    /** explozie de particule la (x,y) în px relativ la canvas */
    burst(x, y, n, o = {}) {
      if (small) n = Math.ceil(n / 2);
      const kind = KIND_INDEX[o.kind || opts.kind || 'spark'];
      const cols = (o.colors || opts.colors || ['#F3EBDD']).map(hex);
      for (let i = 0; i < n; i++) {
        const ang = (o.angle ?? -Math.PI / 2) + (Math.random() - 0.5) * (o.spread ?? Math.PI * 2);
        const sp = (o.speed ?? 6) * (0.3 + Math.random());
        list.push({
          ambient: false, kind, x: x + (Math.random() - 0.5) * (o.jitter || 0), y: y + (Math.random() - 0.5) * (o.jitterY ?? o.jitter ?? 0),
          vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
          rot: o.kind === 'hair' ? Math.random() * 6.28 : ang + Math.PI / 2, vr: (Math.random() - 0.5) * (o.spin ?? 0.15),
          size: (o.size ?? 18) * (0.6 + Math.random() * 0.8), stretch: o.stretch ?? 1, flip: 1,
          color: cols[(Math.random() * cols.length) | 0], a0: 1, alpha: 1,
          grav: o.grav ?? 1, drag: o.drag ?? 0.97, life: (o.life ?? 50) * (0.6 + Math.random() * 0.8),
        });
      }
      if (list.length > 900) list.splice(0, list.length - 900);
      start();
    },
    clear() { for (let i = list.length - 1; i >= 0; i--) if (!list[i].ambient) list.splice(i, 1); },
    resize,
  };
}
