// Eigene, schlanke Shader: viel Licht und Spiegelung bei wenig Rechenlast.
import * as T from 'three';
export const FOG = { fogC: { value: new T.Color('#0a0c1c') }, fogD: { value: 0.0022 } };
export const REFL = { rTex: { value: null }, rMat: { value: new T.Matrix4() }, rRect: { value: new T.Vector4(0, 0, 1, 1) }, rOn: { value: 1 } };
export const TIME = { value: 0 };
const fogV = 'uniform float fogD; varying float vF;', fogW = 'vF = exp(-length(cameraPosition - w.xyz) * fogD);';

export function carMat(env) {
  return new T.ShaderMaterial({
    uniforms: { env, map: { value: null }, mat: { value: null }, ...FOG, amb: { value: 1 }, brake: { value: 0 }, lights: { value: 1 }, lamp: { value: new T.Vector4(0, 0, 0, 0) }, lampC: { value: new T.Color('#ffd9a0') }, ax: { value: new T.Vector3(0, 0, 1) }, dim: { value: 1 } },
    vertexShader: `attribute vec3 color; attribute vec3 mat; varying vec3 vC, vM, vN, vP; varying vec2 vU; varying float vZ; ${fogV}
      void main(){ vC = color; vM = mat; vU = uv; vZ = position.z; vec4 w = modelMatrix * vec4(position,1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; ${fogW} gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform samplerCube env; uniform sampler2D map, mat; uniform vec3 fogC, lampC, ax; uniform vec4 lamp; uniform float amb, brake, lights, dim; varying vec3 vC, vM, vN, vP; varying vec2 vU; varying float vZ, vF;
      void main(){ vec3 c = vC, m = vM; if (vU.x > -.5) { c = texture2D(map, vU).rgb; m = texture2D(mat, vU).rgb; }
        vec3 N = normalize(vN), V = normalize(cameraPosition - vP), R = reflect(-V, N); float nv = max(dot(N, V), 0.), f = pow(1. - nv, 5.);
        vec3 irr = textureLod(env, N, 6.).rgb * amb + .01, rough = textureLod(env, R, 4.2).rgb * amb, sharp = textureLod(env, R, m.b > .5 ? .6 : 1.2).rgb * amb;
        irr = mix(vec3(dot(irr, vec3(.3, .5, .2))), irr, .3); rough = mix(vec3(dot(rough, vec3(.3, .5, .2))), rough, .4);
        float p = m.r * (1. - m.b), g = m.b;
        // Straßenlaternen ziehen als Lichtpunkte über den Lack
        float up = max(R.y, .02), sx = dot(R, ax), k = lamp.y / up; vec3 side = vec3(ax.z, 0., -ax.x); float al = sx * k + lamp.x, la = dot(R, side) * k; al = abs(fract(al / lamp.z + .5) - .5) * lamp.z; la = min(abs(la - lamp.w), abs(la + lamp.w)); float li = lamp.y > 0. && R.y > .02 ? exp(-(al * al * .35 + la * la * .22)) : 0.;
        vec3 col = c * irr * (1.1 - .5 * p) * (1. - g) + c * rough * p * .95 + sharp * (p * (.045 + .9 * f) + g * (.09 + .9 * f)) + rough * .05 * (1. - p);
        col += lampC * li * (p * (.35 * c + .16 + f) + g * (.3 + f)) * 3.;
        float rear = step(vZ, -.5); col = mix(col, c * mix(3.2 * lights, .9 + 4.5 * brake, rear), clamp(m.g, 0., 1.));
        gl_FragColor = vec4(mix(fogC, col * dim, vF), 1.); }`,
  });
}
// Schatten, Unterbodenlicht, Scheinwerferkegel und Bremslicht auf der Straße: ein Rechteck je Auto
export function groundMat() {
  return new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    uniforms: { glow: { value: new T.Color(0) }, halfS: { value: new T.Vector2(1, 2.3) }, lights: { value: 1 }, brake: { value: 0 }, ...FOG, sh: { value: 0.85 } },
    vertexShader: `varying vec2 q; ${fogV} void main(){ q = position.xz; vec4 w = modelMatrix * vec4(position,1.); ${fogW} gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform vec3 glow; uniform vec2 half_; uniform float lights, brake, sh; varying vec2 q; varying float vF;
      void main(){ vec2 d = abs(q) - half_ + .25; float r = length(max(d, 0.)) + min(max(d.x, d.y), 0.); float s = sh * (1. - smoothstep(-.35, .45, r));
        vec3 c = glow * (exp(-max(r + .1, 0.) * 2.3) * .7) * (1. - smoothstep(1., 2.6, r));
        float z = q.y - half_.y; if (z > 0.) { float w = .5 + z * .16; float a = exp(-pow((q.x - .55) / w, 2.) * 1.6) + exp(-pow((q.x + .55) / w, 2.) * 1.6); c += vec3(1., .96, .86) * lights * a * smoothstep(0., 2.5, z) * exp(-z * .13) * .3 * (1. - smoothstep(14., 20., z)) * (1. - smoothstep(3., 4.4, abs(q.x))); }
        float b = -q.y - half_.y; if (b > 0.) c += vec3(1., .05, .03) * (.12 + brake * .5) * exp(-b * 1.1 - q.x * q.x * .8) * smoothstep(0., .9, b) * (1. - smoothstep(2., 3.8, b));
        gl_FragColor = vec4(c * vF, s * vF); }`.replaceAll('half_', 'halfS') });
}
// Stadt: Texturstapel, Helligkeit und Leuchten sind in den Eckpunkten gespeichert
export function cityMat(tex) {
  return new T.ShaderMaterial({ uniforms: { map: { value: tex }, ...FOG, time: TIME }, side: T.DoubleSide,
    vertexShader: `attribute vec3 color; attribute vec2 lay; varying vec3 vC, vT; varying float vG, vY; ${fogV}
      void main(){ vC = color; vT = vec3(uv, lay.x); vG = lay.y; vec4 w = modelMatrix * vec4(position,1.); vY = w.y; ${fogW} gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `precision highp sampler2DArray; uniform sampler2DArray map; uniform vec3 fogC; varying vec3 vC, vT; varying float vG, vF, vY;
      void main(){ vec4 t = texture(map, vT); vec3 c = t.rgb * vC; c = mix(c, t.rgb * vC * vG, t.a); gl_FragColor = vec4(mix(fogC, c, vF), 1.); }` });
}
export function roadMat(noise) {
  return new T.ShaderMaterial({ uniforms: { nz: { value: noise }, ...FOG, ...REFL, hw: { value: 8 }, lampS: { value: 26 }, lampC: { value: new T.Color('#ffb469') }, base: { value: new T.Color('#1b1d24') }, wet: { value: 1 }, sky: { value: new T.Color('#141a33') }, lanes: { value: 3 }, line: { value: new T.Color('#c9ccd6') }, time: TIME, water: { value: 0 } },
    vertexShader: `attribute vec3 road; varying vec3 vR, vP; varying vec4 vQ; uniform mat4 rMat; ${fogV} void main(){ vR = road; vec4 w = modelMatrix * vec4(position,1.); vP = w.xyz; vQ = rMat * w; ${fogW} gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D nz, rTex; uniform vec3 fogC, lampC, base, sky, line; uniform vec4 rRect; uniform float hw, lampS, wet, rOn, lanes, time, water; varying vec3 vR, vP; varying vec4 vQ; varying float vF;
      void main(){ vec3 n = texture2D(nz, vP.xz * .31).rgb, b = texture2D(nz, vP.xz * .021).rgb; vec3 V = cameraPosition - vP; float d = length(V), nv = V.y / d;
        float isW = water * step(vR.z, .5); float road = vR.z; vec3 c = base * (.55 + .9 * n.r) * (.75 + .5 * b.g) * mix(.8, 1., road); float L = 0., w = fwidth(vR.x) * .7 + .015;
        if (road > .5) { float x = abs(vR.x); L = smoothstep(w, 0., abs(x - hw + .55) - .09); float lw = 2. * (hw - .55) / lanes, lx = abs(fract((vR.x + hw - .55) / lw + .5) - .5) * lw; if (x < hw - 1.2) L = max(L, smoothstep(w, 0., lx - .07) * step(fract(vR.y / 9.), .42)); L *= .55 + .5 * n.g; c = mix(c, line * .5, L * .85);
          float s = abs(fract(vR.y / lampS + .5) - .5) * lampS, e = hw + .6; vec3 pool = lampC * (exp(-s * s * .022 - (x - e) * (x - e) * .02) * 1.5 + .06); c *= 1. + 0. * d; c = c * (.6 + pool * 5.); }
        else c *= 1.25;
        float pud = smoothstep(.5, .68, b.b + (n.b - .5) * .12) * wet, W = mix(.32 * wet + .05, 1., max(pud, isW)); if (isW > .5) { c = vec3(.004, .012, .022); n = texture2D(nz, vP.xz * .05 + time * .012).rgb * .5 + texture2D(nz, vP.zx * .083 - time * .015).rgb * .5; }
        float fr = mix(.06, .85, pow(1. - nv, 3.)) * W; vec3 r = sky;
        if (rOn > .5) { vec2 u = vQ.xy / vQ.w * .5 + .5; float a = mix(.02, .003, pud) * (1. - L * .5) + isW * .03; vec2 o = (n.rg - .5) * a; vec2 q = u + o; vec2 s = vec2(0., mix(.022, .004, pud) / (1. + d * .03));
          #define G(p) texture2D(rTex, rRect.xy + clamp(p, .003, .997) * rRect.zw).rgb
          r = (G(q) * 2. + G(q + s) + G(q - s) + G(q + s * 2.2) ) * .2; }
        c = c * (1. - .5 * pud) + r * fr * 1.25; gl_FragColor = vec4(mix(fogC, c, vF), 1.); }` });
}
export function skyMat() {
  return new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { top: { value: new T.Color() }, mid: { value: new T.Color() }, hor: { value: new T.Color() }, sun: { value: new T.Vector3(0, 0.1, 1) }, sunC: { value: new T.Color() }, sunR: { value: 0.03 }, stars: { value: 1 }, nz: { value: null }, cl: { value: 0.4 } },
    vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }',
    fragmentShader: `uniform vec3 top, mid, hor, sun, sunC; uniform float sunR, stars, cl; uniform sampler2D nz; varying vec3 d;
      void main(){ vec3 v = normalize(d); float h = max(v.y, 0.); vec3 c = mix(mix(hor, mid, smoothstep(0., .16, h)), top, smoothstep(.1, .65, h)); float a = dot(v, sun), k = acos(clamp(a, -1., 1.));
        vec2 u = v.xz / (h + .18); float n = texture2D(nz, u * .06).b * .65 + texture2D(nz, u * .19).b * .35, m = smoothstep(.42, .75, n) * smoothstep(.02, .2, h) * cl;
        c += sunC * (smoothstep(sunR, sunR * .85, k) * 3. * (1. - m) + exp(-k * 7.) * .5 + exp(-k * 2.2) * .16); c = mix(c, hor * 1.1 + sunC * exp(-k * 3.) * .5, m * .7);
        vec3 g = floor(v * 190.); float s = fract(sin(dot(g, vec3(12.99, 78.23, 37.7))) * 43758.5); vec3 e = fract(v * 190.) - .5; c += stars * step(.9972, s) * smoothstep(.35, 0., length(e)) * smoothstep(.05, .3, h) * (1. - m) * 1.4;
        gl_FragColor = vec4(c, 1.); }` });
}
// Leuchtpunkte, Rauch, Funken und Flammen: alles in einem Aufruf
export function spriteMat() {
  return new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms: { ...FOG },
    vertexShader: `attribute vec4 iP; attribute vec4 iC; attribute vec2 iK; varying vec2 q; varying vec4 c; varying float k; uniform float fogD; void main(){ q = position.xy; c = iC; k = iK.y; vec4 v = viewMatrix * vec4(iP.xyz, 1.); float D = -v.z; float a = iK.x; vec2 p = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy; v.xy += p * iP.w; v.z += min(.35, D * .1); c.rgb *= exp(-D * fogD) * smoothstep(.3, 2., D); c.a *= smoothstep(.6, 3., D); gl_Position = projectionMatrix * v; }`,
    fragmentShader: `varying vec2 q; varying vec4 c; varying float k; void main(){ float r = length(q); if (r > 1.) discard; float g = k < .5 ? pow(1. - r, 3.) + .25 * pow(1. - r, 12.) * 4. : k < 1.5 ? (1. - r * r) * (1. - r * r) * (.75 + .25 * sin(q.x * 5. + c.a * 20.) * cos(q.y * 6.)) : pow(1. - r, 1.4); gl_FragColor = vec4(c.rgb * g, k < 1.5 && k > .5 ? c.a * g : 0.); }` });
}
export const quadV = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
export const FINAL = `uniform sampler2D a, b; uniform vec2 px; uniform vec4 rect, fx; uniform float bloom, sharp, asp, fade; varying vec2 u;
  vec3 tm(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
  void main(){ vec2 q = (u - rect.xy) / rect.zw - .5 - fx.xy; vec2 s = q * vec2(asp, 1.); float r = dot(s, s) * 4. / (1. + asp * asp); vec3 c = texture2D(a, u).rgb;
    if (fx.z > .01) { vec2 d = q * rect.zw * fx.z * .07 * smoothstep(.03, .6, r); vec2 lo = rect.xy + px, hi = rect.xy + rect.zw - px; c = c * .3 + .7 * .25 * (texture2D(a, clamp(u - d * .5, lo, hi)).rgb + texture2D(a, clamp(u - d, lo, hi)).rgb + texture2D(a, clamp(u - d * 1.5, lo, hi)).rgb + texture2D(a, clamp(u - d * 2., lo, hi)).rgb); }
    else if (sharp > 0.) { vec3 n = texture2D(a, u + vec2(px.x, 0.)).rgb + texture2D(a, u - vec2(px.x, 0.)).rgb + texture2D(a, u + vec2(0., px.y)).rgb + texture2D(a, u - vec2(0., px.y)).rgb; c = max(vec3(0.), mix(c, clamp(c + (c - n * .25) * sharp, c * .6, c * 1.5 + .02), 1.)); }
    c += texture2D(b, u).rgb * bloom; c += vec3(.05, .22, .6) * fx.w * smoothstep(.25, 1.1, r) * .5; c *= 1. - .42 * smoothstep(.25, 1.25, r); c = tm(c * 1.08); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.12) * fade;
    gl_FragColor = vec4(pow(max(c, 0.), vec3(1. / 2.2)), 1.); }`;
