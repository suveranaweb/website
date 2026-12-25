// One oversized triangle covers the screen; no buffers needed.
export const SCREEN_VERTEX = `
out vec2 vUv;
void main() {
  vUv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(vUv * 2.0 - 1.0, 0.0, 1.0);
}`

// Cursor wake: xy = velocity, z = energy. Carried along by itself and fading out.
export const FLOW_FRAGMENT = `
uniform sampler2D uPrev;
uniform vec2 uPointer;
uniform vec2 uVelocity;
uniform float uAspect;
uniform float uDecay;
uniform float uStep;
in vec2 vUv;
out vec4 color;
void main() {
  vec3 here = texture(uPrev, vUv).xyz;
  vec3 prev = texture(uPrev, vUv - here.xy * uStep).xyz * uDecay;
  vec2 d = (vUv - uPointer) * vec2(uAspect, 1.0);
  float stamp = exp(-dot(d, d) / 0.012);
  float speed = min(length(uVelocity), 1.0);
  prev.xy = mix(prev.xy, uVelocity, stamp * speed);
  prev.z = min(1.0, prev.z + stamp * speed * 0.5);
  color = vec4(prev, 1.0);
}`

export const FIELD_FRAGMENT = `
uniform sampler2D uFlow;
uniform vec2 uRes;      // css px
uniform float uDpr;
uniform float uTime;
uniform vec3 uSphere;   // centre x, y, radius in css px
uniform float uClip;    // sphere is not drawn below this y
uniform float uReveal;
uniform float uFade;
uniform vec2 uLight;    // eased pointer, -1..1
uniform vec4 uRuler;    // x, y, rung spacing, half width of a short rung (px)
uniform vec4 uShape;    // rung at the centre line, lens, tilt, widen
uniform vec4 uPaint;    // flood, drain, active rung, glow
uniform bool uRulerOn;
uniform float uLightness; // 0 = dark theme, 1 = light theme
out vec4 color;

const vec3 ACCENT = vec3(0.247, 0.588, 0.451);

vec3 hash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx) * 2.0 - 1.0;
}
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  #define G(o) dot(hash(i + o), f - o)
  return mix(
    mix(mix(G(vec3(0,0,0)), G(vec3(1,0,0)), u.x), mix(G(vec3(0,1,0)), G(vec3(1,1,0)), u.x), u.y),
    mix(mix(G(vec3(0,0,1)), G(vec3(1,0,1)), u.x), mix(G(vec3(0,1,1)), G(vec3(1,1,1)), u.x), u.y), u.z);
}

float sphereTone(vec2 n) {
  float d2 = dot(n, n);
  if (d2 >= 1.0) return 0.0;
  vec3 N = vec3(n, sqrt(1.0 - d2));
  vec3 L = normalize(vec3(0.5 + uLight.x * 0.6, -0.45 + uLight.y * 0.65, 0.62));

  // Liquid folds travelling over the surface, bright along their crests.
  float t = uTime * 0.16;
  float a = noise(N * 1.25 + vec3(0.0, t, t * 0.6));
  float b = noise(N * 2.1 + a * 1.6 - vec3(t * 0.7, 0.0, t));
  float fold = pow(1.0 - abs(sin(a * 5.0 + b * 3.2 + dot(N, L) * 2.4)), 2.2);

  float light = max(0.0, dot(N, L));
  float rim = pow(1.0 - N.z, 3.0) * 0.22;
  float gloss = pow(light, 14.0) * 0.55;
  return 0.02 + pow(light, 1.35) * (0.2 + 0.95 * fold) + gloss + rim * light + rim * 0.25;
}

// 0 = grey, 1 = green: broad patches drifting over the surface, while the
// balance between the two slowly swings back and forth.
float sphereGreen(vec2 n) {
  vec3 N = vec3(n, sqrt(max(0.0, 1.0 - dot(n, n))));
  float t = uTime * 0.13;
  float drift = noise(N * 0.95 + vec3(t, -t * 0.6, t * 0.4));
  return smoothstep(-0.20, 0.20, drift + 0.10 * sin(uTime * 0.35));
}

// Three dotted orbits tilted around the sphere, each with a bright stretch
// running along it. d is in sphere radii. Returns brightness and ink.
vec2 orbits(vec2 d) {
  const mat2 LEAN = mat2(0.9211, 0.3894, -0.3894, 0.9211);
  const float SQUASH = 0.24;
  vec2 e = LEAN * d;
  if (e.y < 0.0 && dot(d, d) < 1.0) return vec2(0.0); // passes behind the sphere
  vec2 best = vec2(0.0);
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    float radius = 1.17 + k * 0.075;
    float count = 150.0 + k * 10.0;
    float spin = uTime * (0.05 - k * 0.011);
    float slot = floor((atan(e.y / SQUASH, e.x) - spin) / 6.28318 * count) + 0.5;
    float a = slot / count * 6.28318 + spin;
    vec2 at = vec2(cos(a), sin(a) * SQUASH) * radius;
    float comet = pow(fract(a / 6.28318 - uTime * 0.045 + k * 0.31), 5.0);
    float near = 0.65 + 0.35 * sin(a);
    float size = (0.7 + 1.5 * comet) * near;
    float ink = 1.0 - smoothstep(size - 0.6, size + 0.6, length(e - at) * uSphere.z);
    if (ink > best.y) best = vec2(comet, ink * (0.35 + 0.65 * comet) * near);
  }
  return best;
}

// Ruler of rungs on a plane that can tilt back into a road.
// Returns ink colour and dot radius (in cells) for one halftone cell.
const float RUNG_PITCH = 5.0;
vec4 rulerCell(vec2 c, vec2 push) {
  float flood = uPaint.x, tilt = uShape.z;
  float road = tilt / 1.2;
  vec2 q = c - push * 26.0 * (1.0 - flood);
  float s = (q.y - uRuler.y) / uRes.y;
  float along = (c.x / uRes.x + 1.0 - c.y / uRes.y) * 0.5;

  float spacing = uRuler.z * (1.0 + 2.6 * road); // broad stripes once it is a road

  float tone = 0.0, heat = 0.0;
  float den = cos(tilt) + s * sin(tilt);
  if (den > 0.03) {
    float persp = den / cos(tilt);
    float v = s / den * uRes.y / spacing + uShape.x;
    float k = floor(v + 0.5);
    float gap = spacing * persp * persp * cos(tilt);  // px between rungs here
    bool major = mod(k, 10.0) < 0.5;

    float lens = uShape.y * exp(-s * s / 0.026) * (1.0 - road);
    float duty = mix(major ? 0.0 : lens * 0.74, 0.58, road);
    duty = mix(duty, 1.0, flood * flood);
    float edge = abs(v - k) * gap - 0.5 * duty * gap;
    tone = clamp(1.0 - edge / RUNG_PITCH, 0.0, 1.0);

    float glow = abs(k - uPaint.z) < 0.5 ? uPaint.w : 0.0;
    float hw = uRuler.w * persp * uShape.w;
    float right = major ? mix(hw * (2.6 + glow * 1.4), hw, road) : hw;
    float dx = q.x - uRuler.x;
    tone *= step(-hw, dx) * step(dx, right);

    float flat_ = 1.0 - smoothstep(0.17, 0.31, abs(s));
    tone *= mix(flat_ * (0.45 + 0.55 * max(lens, max(glow, major ? 0.25 : 0.0))), smoothstep(1.1, 3.2, gap / RUNG_PITCH), road);
    heat = glow;
  }

  // Fill what the road leaves open, bottom to top, then drain corner to corner.
  tone = max(tone, clamp(flood * 2.0 - 0.75 - (1.0 - c.y / uRes.y) * 0.25, 0.0, 1.0));
  tone *= 1.0 - clamp(uPaint.y * 1.8 - along * 0.8, 0.0, 1.0);
  float r = mix(0.42, 0.78, smoothstep(0.35, 1.0, flood)) * sqrt(tone);
  return vec4(mix(vec3(0.91), ACCENT, heat), r);
}

void main() {
  vec2 p = gl_FragCoord.xy / uDpr;
  p.y = uRes.y - p.y;
  vec2 uv = gl_FragCoord.xy / (uRes * uDpr);
  vec3 flow = texture(uFlow, uv).xyz;
  vec2 push = vec2(flow.x, -flow.y);

  // Slow smoke: warped noise with one soft and one tighter edge.
  vec2 q = p / max(uRes.x, uRes.y) * 1.7 - push * 0.34;
  float t = uTime * 0.045;
  float n1 = noise(vec3(q * 1.1, t));
  float n2 = noise(vec3(q * 1.5 + n1 * 1.8 + 7.0, t * 1.3));
  float v = 0.5 + 0.5 * sin(n1 * 5.0 + n2 * 5.5 + t * 2.0);
  v = mix(v, smoothstep(0.32, 0.62, v), 0.55);
  vec3 col = vec3(mix(mix(0.030, 0.118, v) + flow.z * 0.035, mix(0.815, 0.945, v) - flow.z * 0.04, uLightness));

  // Dot grid; dots in the cursor's wake swell a little and lift out of the smoke.
  vec2 grid = mod(p + push * 5.0, 24.0) - 12.0;
  float heat = smoothstep(0.03, 0.75, flow.z);
  float dot_ = 1.0 - smoothstep(0.0, 1.0, length(grid) - (0.6 + heat * 0.8));
  col = mix(col, vec3(1.0 - uLightness), dot_ * (0.10 + 0.20 * heat));

  // Green light spilling out from behind the sphere.
  vec2 fromSphere = (p - uSphere.xy) / uSphere.z;
  vec2 halo = fromSphere - vec2(0.25, -0.2);
  col += vec3(0.012, 0.150, 0.098) * exp(-dot(halo, halo) * 0.85) * (0.62 + 0.30 * sin(uTime * 0.35)) * uReveal * uFade * (1.0 - uLightness);
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; // no banding

  // Halftone sphere: tone sampled once per lattice cell, drawn as dot size.
  if (uReveal > 0.0 && p.y < uClip && distance(p, uSphere.xy) < uSphere.z * 1.25) {
    float pitch = max(5.5, uSphere.z / 46.0);
    mat2 rot = mat2(0.9287, 0.3709, -0.3709, 0.9287);
    vec2 g = rot * (p - uSphere.xy) / pitch;
    vec2 cell = floor(g) + 0.5;
    vec2 centre = (transpose(rot) * cell) * pitch;
    vec2 cellUv = (uSphere.xy + centre) / uRes;
    vec3 cf = texture(uFlow, vec2(cellUv.x, 1.0 - cellUv.y)).xyz;
    vec2 n = (centre - vec2(cf.x, -cf.y) * uSphere.z * 0.34) / uSphere.z;
    float grow = clamp(uReveal * 1.7 - length(n) * 0.7, 0.0, 1.0);
    float tone = clamp(sphereTone(n), 0.0, 1.0);
    float r = 0.54 * sqrt(tone) * grow * uFade;
    r *= smoothstep(0.0, 110.0, uClip - uSphere.y - centre.y); // dissolve towards the hero's edge
    float aa = 0.75 / (pitch * uDpr);
    float ink = r < 0.05 ? 0.0 : 1.0 - smoothstep(r - aa, r + aa, length(g - cell));
    float green = sphereGreen(n);
    vec3 shade = mix(vec3(0.36), vec3(0.055, 0.315, 0.225), green);
    vec3 crest = mix(vec3(0.90), vec3(0.215, 0.545, 0.410), green);
    col = mix(col, mix(shade, crest, smoothstep(0.10, 0.62, tone)), ink);
  }

  if (uReveal > 0.0 && p.y < uClip && dot(fromSphere, fromSphere) < 2.0) {
    vec2 orbit = orbits(fromSphere);
    float shown = smoothstep(0.55, 1.0, uReveal) * uFade * smoothstep(0.0, 110.0, uClip - p.y);
    if (uRes.x >= 1024.0) shown *= smoothstep(-1.0, -0.7, fromSphere.x); // keep clear of the headline
    col = mix(col, mix(ACCENT, vec3(0.93, 0.96, 0.94), orbit.x), orbit.y * shown);
  }

  if (uRulerOn) {
    vec2 g = p / RUNG_PITCH;
    vec2 cell = floor(g) + 0.5;
    vec2 centre = cell * RUNG_PITCH;
    vec3 cf = texture(uFlow, vec2(centre.x / uRes.x, 1.0 - centre.y / uRes.y)).xyz;
    vec4 rung = rulerCell(centre, vec2(cf.x, -cf.y));
    float aa = 0.6 / (RUNG_PITCH * uDpr);
    float ink = rung.a < 0.06 ? 0.0 : 1.0 - smoothstep(rung.a - aa, rung.a + aa, length(g - cell));
    col = mix(col, rung.rgb, ink);
  }

  color = vec4(col, 1.0);
}`
