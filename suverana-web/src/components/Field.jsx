import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'
import { createProgram, hasWebGL2 } from '../gl/utils.js'
import { scene } from '../gl/scene.js'
import { SCREEN_VERTEX, FLOW_FRAGMENT, FIELD_FRAGMENT } from '../gl/field.glsl.js'

const FLOW_SIZE = 128

/**
 * Living background behind the whole page: slow smoke, dot grid, the hero's
 * halftone sphere and the process ruler, all pushed around by the cursor's wake.
 * Sections drive it through gl/scene.js. The sphere fills
 * [data-sphere] and is cut off at the bottom of [data-sphere-clip].
 * Without WebGL2 the CSS dot grid in index.css stays visible instead.
 */
export default function Field() {
  const ref = useRef(null)

  useEffect(() => {
    if (!hasWebGL2()) return
    const canvas = ref.current
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' })
    gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')

    const flow = createProgram(gl, SCREEN_VERTEX, FLOW_FRAGMENT)
    const field = createProgram(gl, SCREEN_VERTEX, FIELD_FRAGMENT)
    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)

    const targets = [0, 1].map(() => {
      const texture = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, FLOW_SIZE, FLOW_SIZE, 0, gl.RGBA, gl.HALF_FLOAT, null)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      const buffer = gl.createFramebuffer()
      gl.bindFramebuffer(gl.FRAMEBUFFER, buffer)
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)
      gl.clearColor(0, 0, 0, 1)
      gl.clear(gl.COLOR_BUFFER_BIT)
      return { texture, buffer }
    })

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const anchor = document.querySelector('[data-sphere]')
    const clip = document.querySelector('[data-sphere-clip]')
    const pointer = { x: 0.5, y: 0.5, lastX: 0.5, lastY: 0.5, seen: false }
    const velocity = { x: 0, y: 0 }
    const light = { x: 0, y: 0, toX: 0, toY: 0 }
    let width = 0
    let height = 0
    let dpr = 1

    const drawFlow = (dt) => {
      // Screen heights per second, scaled so a brisk flick reaches full strength.
      const vx = (((pointer.x - pointer.lastX) * width) / height / dt) * 0.45
      const vy = ((pointer.y - pointer.lastY) / dt) * 0.45
      pointer.lastX = pointer.x
      pointer.lastY = pointer.y
      const k = 1 - Math.exp(-dt * 18)
      velocity.x += (gsap.utils.clamp(-1, 1, vx) - velocity.x) * k
      velocity.y += (gsap.utils.clamp(-1, 1, vy) - velocity.y) * k

      gl.useProgram(flow.program)
      gl.bindFramebuffer(gl.FRAMEBUFFER, targets[1].buffer)
      gl.viewport(0, 0, FLOW_SIZE, FLOW_SIZE)
      gl.bindTexture(gl.TEXTURE_2D, targets[0].texture)
      gl.uniform2f(flow.uniforms.uPointer, pointer.x, pointer.y)
      gl.uniform2f(flow.uniforms.uVelocity, velocity.x, velocity.y)
      gl.uniform1f(flow.uniforms.uAspect, width / height)
      gl.uniform1f(flow.uniforms.uDecay, Math.exp(-dt * 1.5))
      gl.uniform1f(flow.uniforms.uStep, dt * 0.45)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      targets.reverse()
    }

    const drawField = (time) => {
      const { reveal, scroll } = motion.matches ? { reveal: 1, scroll: 0 } : scene.sphere
      const { ruler } = scene
      const box = anchor.getBoundingClientRect()
      const radius = box.width / 2
      const u = field.uniforms

      gl.useProgram(field.program)
      gl.bindFramebuffer(gl.FRAMEBUFFER, null)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.bindTexture(gl.TEXTURE_2D, targets[0].texture)
      gl.uniform2f(u.uRes, width, height)
      gl.uniform1f(u.uDpr, dpr)
      gl.uniform1f(u.uTime, time + 20)
      gl.uniform3f(
        u.uSphere,
        box.left + radius + light.x * 12,
        box.top + radius + light.y * 12 + scroll * radius * 0.6,
        radius,
      )
      gl.uniform1f(u.uClip, clip.getBoundingClientRect().bottom)
      gl.uniform1f(u.uReveal, box.bottom + radius < 0 ? 0 : reveal)
      gl.uniform1f(u.uFade, 1 - scroll * 0.6)
      gl.uniform2f(u.uLight, light.x, light.y)
      gl.uniform1f(u.uLightness, scene.light)
      gl.uniform1i(u.uRulerOn, ruler.visible ? 1 : 0)
      gl.uniform4f(u.uRuler, ruler.x, ruler.y, height * 0.031, ruler.halfWidth)
      gl.uniform4f(u.uShape, ruler.day * 10, ruler.lens, ruler.tilt, ruler.widen)
      gl.uniform4f(u.uPaint, ruler.flood, ruler.drain, ruler.active * 10, ruler.glow)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const tick = (time, deltaMs) => {
      if (motion.matches || !height) return
      const dt = gsap.utils.clamp(0.001, 0.05, deltaMs / 1000)
      const k = 1 - Math.exp(-dt * 4)
      light.x += (light.toX - light.x) * k
      light.y += (light.toY - light.y) * k
      drawFlow(dt)
      drawField(time)
    }

    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      drawField(0)
    }

    const onPointerMove = (e) => {
      pointer.x = e.clientX / width
      pointer.y = 1 - e.clientY / height
      // First contact, or a new finger: place the pointer without a streak.
      if (!pointer.seen) {
        pointer.lastX = pointer.x
        pointer.lastY = pointer.y
        pointer.seen = true
      }
      light.toX = pointer.x * 2 - 1
      light.toY = 1 - pointer.y * 2
    }
    const onPointerEnd = (e) => {
      if (e.pointerType !== 'mouse') pointer.seen = false
    }
    const onStill = () => motion.matches && drawField(0)

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize() // the wake divides by the canvas size, so measure before the first frame
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerEnd)
    window.addEventListener('pointercancel', onPointerEnd)
    // With reduced motion nothing animates, but the sphere must scroll with the page.
    window.addEventListener('scroll', onStill, { passive: true })
    motion.addEventListener('change', onStill)
    gsap.ticker.add(tick)
    document.documentElement.classList.add('has-field')

    return () => {
      gsap.ticker.remove(tick)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerEnd)
      window.removeEventListener('pointercancel', onPointerEnd)
      window.removeEventListener('scroll', onStill)
      motion.removeEventListener('change', onStill)
      document.documentElement.classList.remove('has-field')
      for (const { texture, buffer } of targets) {
        gl.deleteTexture(texture)
        gl.deleteFramebuffer(buffer)
      }
      gl.deleteProgram(flow.program)
      gl.deleteProgram(field.program)
      gl.deleteVertexArray(vao)
    }
  }, [])

  return (
    <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full" />
  )
}
