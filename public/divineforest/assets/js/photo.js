// The opening photograph, alive: the sky and the cloud on the summit drift, the low cloud billows, the sea glints, mist
// moves over the far land, and on the way in the camera pushes into a cloud. Plain WebGL over the same <img> the page
// shows first (the LCP), with data/photo-mask.webp (lib/photo.mjs: R sky, G sea, B depth). Every motion moves the
// photo's own pixels along a flow in two phases that cross-fade, so it loops without a seam and nothing tiles.
const VS = 'attribute vec2 p; varying vec2 vUv; void main() { vUv = vec2(p.x, -p.y) * .5 + .5; gl_Position = vec4(p, 0., 1.); }';
const FS = `precision highp float;
varying vec2 vUv;
uniform sampler2D uImg; uniform sampler2D uMask; uniform sampler2D uN;
uniform vec4 uRect; uniform float uT; uniform float uCloud; uniform float uDepth; uniform vec2 uAsp; uniform vec3 uFog;
uniform vec4 uPuff; // the low cloud in front of the mountain: centre and radii, photo uv
float n1(vec2 p) { return texture2D(uN, p).r; }
vec2 curl(vec2 p) { float e = 1. / 256.; return vec2(n1(p + vec2(0., e)) - n1(p - vec2(0., e)), n1(p - vec2(e, 0.)) - n1(p + vec2(e, 0.))) * 128.; }
// Two phases of a flow, a half period apart; each restarts while the other carries the picture.
vec3 flow(vec2 uv, vec2 v, float T) {
  float a = fract(uT / T), b = fract(uT / T + .5), w = abs(1. - 2. * a);
  return mix(texture2D(uImg, uv - v * a).rgb, texture2D(uImg, uv - v * b).rgb, w);
}
float fbm(vec2 p) { return n1(p) * .5 + n1(p * 2.03 + .37) * .3 + n1(p * 4.1 + .71) * .2; }
void main() {
  vec2 uv = uRect.xy + vUv * uRect.zw;
  vec3 m = texture2D(uMask, uv).rgb;
  vec3 col = texture2D(uImg, uv).rgb;
  if (m.r > .001) { // sky: west to east, faster high up, swirled a little
    vec2 v = (vec2(1., -.06) * mix(.25, 1., smoothstep(.5, .08, uv.y)) + curl(uv * vec2(1.1, .8)) * .012) * .012 * m.r;
    col = flow(uv, v * uAsp, 26.);
  }
  vec2 d = (uv - uPuff.xy) / uPuff.zw; float pf = 1. - smoothstep(.55, 1., dot(d, d));
  if (pf > 0.) col = mix(col, flow(uv, curl(uv * 3. + .5) * .00025 * uAsp, 18.), pf); // billows in place
  if (m.g > .01) { // sea: wind bands sliding along the shore, a shimmer, glints of the sunset sky
    vec2 s = vec2(uv.x * 2.2, uv.y * 14.);
    float a = fract(uT / 20.), b = fract(uT / 20. + .5), w = abs(1. - 2. * a);
    float band = mix(fbm(s * vec2(1., .5) - vec2(a * .3, 0.)), fbm(s * vec2(1., .5) - vec2(b * .3 + .5, 0.)), w);
    float sp = mix(n1(s * vec2(6., 2.) + vec2(a * .9, 0.)), n1(s * vec2(6., 2.) + vec2(b * .9 + .3, 0.)), w);
    vec3 under = texture2D(uImg, uv + vec2(0., (band - .5) * .0025)).rgb;
    col = mix(col, under * (.94 + .14 * band) + vec3(1., .82, .74) * pow(sp, 14.) * .35 * band, m.g);
  }
  if (m.r < .99 && m.g < .5) { // mist drifting over the far land
    float far = smoothstep(.45, .95, m.b) * (1. - m.r);
    float a = fract(uT / 32.), b = fract(uT / 32. + .5), w = abs(1. - 2. * a);
    vec2 q = uv * vec2(3., 16.);
    float mist = mix(fbm(q - vec2(a * .5, 0.)), fbm(q - vec2(b * .5 + .5, 0.)), w);
    col = mix(col, uFog * 1.05, far * smoothstep(.45, .85, mist) * .22);
  }
  if (uCloud > 0.) { // the push: three sheets of cloud coming at the camera, thickening until they fill the frame
    float cov = 0.; vec3 lit = vec3(0.);
    for (int i = 0; i < 3; i++) {
      float z = fract(uDepth + float(i) / 3.), sc = mix(2.4, .35, z), fade = smoothstep(0., .3, z) * smoothstep(1., .75, z);
      vec2 q = (vUv - .5) * vec2(uRect.z / uRect.w * uAsp.y, 1.) * sc + vec2(float(i) * .37, float(i) * .21) + vec2(uT * .004, 0.);
      float n = fbm(q * .5) * .65 + fbm(q * 1.7) * .35;
      float c = smoothstep(1.05 - uCloud * 1.15, 1.25 - uCloud * 1.15, n) * fade;
      lit += c * (1. - cov) * mix(uFog * .78, uFog * 1.12, smoothstep(.4, .9, fbm(q * 1.2 + .3)));
      cov += c * (1. - cov);
    }
    float full = smoothstep(.72, 1., uCloud);
    col = mix(mix(col, lit / max(cov, .001), cov), uFog, full);
  }
  gl_FragColor = vec4(col, 1.);
}`;

// Tileable value noise, 256 square, smoothed, for the flows and the sea.
function noiseTex() {
  const S = 256, out = new Uint8Array(S * S), f = 16, L = new Float32Array(f * f);
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < L.length; k++) L[k] = rnd();
  const sm = (t) => t * t * (3 - 2 * t), at = (p, q) => L[(q % f) * f + (p % f)];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const gx = (x / S) * f, gy = (y / S) * f, i = Math.floor(gx), j = Math.floor(gy), fx = sm(gx - i), fy = sm(gy - j);
    out[y * S + x] = 255 * ((at(i, j) * (1 - fx) + at(i + 1, j) * fx) * (1 - fy) + (at(i, j + 1) * (1 - fx) + at(i + 1, j + 1) * fx) * fy);
  }
  return out;
}

export async function createPhoto(host, img, { mask, puff, fog, onSlow }) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false });
  if (!gl) return null;
  const bmp = await fetch(mask).then((r) => r.blob()).then((b) => createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }));
  await img.decode().catch(() => {});
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const tex = (unit, src, opts = {}) => {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    if (src instanceof Uint8Array) gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 256, 256, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, src);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const wrap = opts.repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
  };
  tex(0, img); tex(1, bmp); tex(2, noiseTex(), { repeat: true });
  const U = (n) => gl.getUniformLocation(prog, n);
  gl.uniform1i(U('uImg'), 0); gl.uniform1i(U('uMask'), 1); gl.uniform1i(U('uN'), 2);
  gl.uniform2f(U('uAsp'), 1, img.naturalWidth / img.naturalHeight); gl.uniform4f(U('uPuff'), ...puff); gl.uniform3f(U('uFog'), ...fog);
  canvas.setAttribute('aria-hidden', 'true');
  host.append(canvas);

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rect = [0, 0, 1, 1], cloud = 0, depth = 0, on = true, raf = 0, t0 = performance.now(), w = 0, h = 0;
  const cbs = [];
  // Light on purpose: about 30 frames a second (the motion is slow), at most about 1.6 megapixels, and if the device
  // still can't keep up (under ~15 fps over 40 frames) it stops and the still photo stays.
  let lastDraw = 0, slowN = 0, slowSum = 0;
  function draw(now) {
    raf = 0;
    if (now - lastDraw < 30 && lastDraw) { if (on && !reduce && !document.hidden) raf = requestAnimationFrame(draw); return; }
    if (lastDraw && on && slowN < 40) { slowSum += now - lastDraw; if (++slowN === 40 && slowSum / 40 > 70) { on = false; canvas.remove(); onSlow?.(); return; } }
    lastDraw = now;
    const t = reduce ? 0 : (now - t0) / 1000;
    gl.uniform4f(U('uRect'), ...rect); gl.uniform1f(U('uT'), t); gl.uniform1f(U('uCloud'), cloud); gl.uniform1f(U('uDepth'), depth);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    cbs.forEach((cb) => cb(t));
    if (on && !reduce && !document.hidden) raf = requestAnimationFrame(draw);
  }
  const request = () => { if (!raf) raf = requestAnimationFrame(draw); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden && on) request(); });
  new ResizeObserver(([e]) => {
    w = e.contentRect.width; h = e.contentRect.height;
    const dpr = Math.min(devicePixelRatio, 1.5, Math.sqrt(1.6e6 / Math.max(1, w * h)));
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); gl.viewport(0, 0, canvas.width, canvas.height); request();
  }).observe(host);
  return {
    canvas,
    set(r, c, z) { rect = r; cloud = c; depth = z; request(); },
    active(x) { on = x; if (x) request(); else if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    onFrame: (cb) => cbs.push(cb),
  };
}
