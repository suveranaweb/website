import { createProgram } from './utils.js'

const SEGMENTS = 40
const SPACING = 1.12 // radians between neighbouring cards
const ASPECT = 16 / 10
const HEADER = 72 // px at the top kept clear for the header buttons
const CAMERA = 3.2 // camera distance in coil radii

const VERTEX = `
uniform vec2 uStage;
uniform vec2 uCentre;   // offset of the coil centre from the stage centre, px
uniform vec2 uCard;     // width, height px
uniform float uRadius;
uniform float uTheta;
uniform float uLift;    // px above the centre line
uniform float uShear;   // px, from scroll speed
uniform float uZoom;    // 0 = on the coil, 1 = flat and filling the canvas
in vec2 aUv;
out vec2 vUv;
out float vFacing;
void main() {
  vUv = aUv;
  float a = uTheta + (aUv.x - 0.5) * uCard.x / uRadius;
  vFacing = cos(a);
  float z = (vFacing - 1.0) * uRadius;
  float y = (aUv.y - 0.5) * uCard.y + uLift + (aUv.x - 0.5) * uShear;
  float w = 1.0 - z / (uRadius * ${CAMERA.toFixed(1)});
  vec2 px = vec2(sin(a) * uRadius, y);
  vec4 coiled = vec4((px + uCentre * w) * 2.0 / uStage, 0.0, w);
  gl_Position = mix(coiled, vec4(aUv * 2.0 - 1.0, 0.0, 1.0), uZoom);
}`

const FRAGMENT = `
uniform sampler2D uMap;
uniform vec2 uCard;
uniform float uLoaded;
uniform float uZoom;
uniform vec2 uCrop;     // part of the image shown, from the top centre
in vec2 vUv;
in float vFacing;
out vec4 color;
void main() {
  vec2 half_ = uCard * 0.5;
  vec2 d = abs((vUv - 0.5) * uCard) - half_ + 10.0;
  float edge = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 10.0;
  float mask = mix(1.0 - smoothstep(-fwidth(edge), 0.0, edge), 1.0, smoothstep(0.85, 1.0, uZoom));
  float facing = mix(vFacing, 1.0, uZoom);
  float alpha = mask * smoothstep(-0.05, 0.30, facing) * uLoaded;
  vec3 c = texture(uMap, vec2(0.5 + (vUv.x - 0.5) * uCrop.x, (1.0 - vUv.y) * uCrop.y)).rgb;
  c *= mix(0.35, 1.0, smoothstep(0.1, 0.9, facing));
  c += pow(max(0.0, 1.0 - abs(facing - 0.86) * 9.0), 2.0) * 0.05;
  color = vec4(c * alpha, alpha);
}`

/** Cards on a rising coil. render() takes the fractional index of the front card. */
export function createCoil(canvas, sources) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true })
  const { program, uniforms: u } = createProgram(gl, VERTEX, FRAGMENT)
  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)

  const strip = new Float32Array((SEGMENTS + 1) * 4)
  for (let i = 0; i <= SEGMENTS; i++) strip.set([i / SEGMENTS, 0, i / SEGMENTS, 1], i * 4)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, strip, gl.STATIC_DRAW)
  const location = gl.getAttribLocation(program, 'aUv')
  gl.enableVertexAttribArray(location)
  gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const anisotropy = gl.getExtension('EXT_texture_filter_anisotropic')
  let disposed = false
  const cards = sources.map((src) => {
    const card = { texture: gl.createTexture(), loaded: 0 }
    const image = new Image()
    image.src = src
    image
      .decode()
      .then(() => {
        if (disposed) return
        gl.bindTexture(gl.TEXTURE_2D, card.texture)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
        gl.generateMipmap(gl.TEXTURE_2D)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        if (anisotropy) gl.texParameterf(gl.TEXTURE_2D, anisotropy.TEXTURE_MAX_ANISOTROPY_EXT, 8)
        card.loaded = 1
      })
      .catch((error) => console.error(`Template image failed to load: ${src}`, error))
    return card
  })

  let width = 0
  let height = 0
  let stage = null // while zooming: the canvas covers the window, the coil keeps its place

  const fitCanvas = (w, h) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    gl.viewport(0, 0, canvas.width, canvas.height)
  }

  /** `below`: px kept free under the front card for its caption. */
  const layout = (below) => {
    const free = Math.max(height - HEADER - below, 160)
    const narrow = width < 768
    const cardWidth = Math.min(width * (narrow ? 0.86 : 0.53), free * 0.9 * ASPECT)
    const radius = narrow ? cardWidth * 0.95 : Math.max(cardWidth * 1.02, width * 0.42)
    return {
      cardWidth,
      cardHeight: cardWidth / ASPECT,
      radius,
      visibleWidth: 2 * radius * Math.sin(cardWidth / radius / 2) * 0.97, // bent, seen from the front
      rise: free * 0.09, // px climbed per radian
      centreY: HEADER + free / 2,
    }
  }

  return {
    layout,
    resize() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      fitCanvas(width, height)
    },
    /** Call once the canvas covers the window. `top`: where the stage sits in it, px. Ends with endZoom(). */
    startZoom(top) {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      stage = { w, h, shift: h / 2 - (top + height / 2) }
      fitCanvas(w, h)
    },
    endZoom() {
      stage = null
    },
    /** Draws the cards and returns where each one ended up, in stage px. `zoom` enlarges the front card. */
    render({ phase, shear, tiltX, tiltY, below, zoom = 0 }) {
      const { cardWidth, cardHeight, radius, rise, centreY } = layout(below)
      const offsetY = height / 2 - centreY + tiltY

      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.useProgram(program)
      gl.uniform2f(u.uStage, stage?.w ?? width, stage?.h ?? height)
      gl.uniform2f(u.uCentre, tiltX, offsetY + (stage?.shift ?? 0))
      gl.uniform2f(u.uCard, cardWidth, cardHeight)
      gl.uniform1f(u.uRadius, radius)
      gl.uniform1f(u.uShear, shear * cardWidth)

      cards
        .map((card, i) => ({ card, theta: (phase - i) * SPACING }))
        .filter(({ theta }) => Math.abs(theta) < 2.2)
        .sort((a, b) => Math.abs(b.theta) - Math.abs(a.theta)) // far to near
        .forEach(({ card, theta }, i, { length }) => {
          gl.bindTexture(gl.TEXTURE_2D, card.texture)
          gl.uniform1f(u.uTheta, theta)
          gl.uniform1f(u.uLift, theta * rise)
          gl.uniform1f(u.uLoaded, card.loaded)
          const t = i === length - 1 ? zoom : 0
          // Crops the image to the shape the card has right now, so it never looks stretched.
          const aspect = t ? (cardWidth + (stage.w - cardWidth) * t) / (cardHeight + (stage.h - cardHeight) * t) : ASPECT
          gl.uniform1f(u.uZoom, t)
          gl.uniform2f(u.uCrop, Math.min(1, aspect / ASPECT), Math.min(1, ASPECT / aspect))
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2)
        })

      return cards.map((_, i) => {
        const theta = (phase - i) * SPACING
        const scale = 1 / (1 + (1 - Math.cos(theta)) / CAMERA)
        return {
          theta,
          scale,
          x: width / 2 + tiltX + Math.sin(theta) * radius * scale,
          bottom: height / 2 - offsetY - (theta * rise - cardHeight / 2) * scale,
          distance: radius * CAMERA,
        }
      })
    },
    dispose() {
      disposed = true
      cards.forEach(({ texture }) => gl.deleteTexture(texture))
      gl.deleteBuffer(buffer)
      gl.deleteVertexArray(vao)
      gl.deleteProgram(program)
    },
  }
}
