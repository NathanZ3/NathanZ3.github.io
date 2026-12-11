import { Mesh, Program, Renderer, Texture, Triangle, Vec2 } from 'ogl'
import { gsap } from '../lib/gsap'
import { hasFinePointer } from '../lib/env'
import { getScrollVelocity } from '../lib/scroll'
import { BAYER, FULLSCREEN_VERTEX } from './glsl'

/**
 * Image WebGL « haute résolution » :
 *  - révélation : dissolution tramée (Bayer) + pixelisation qui se résout jusqu'à la netteté ;
 *  - survol : impulsion de pixels, onde autour du curseur, aberration chromatique, léger zoom ;
 *  - scroll : courbure proportionnelle à la vitesse (Lenis).
 * Ne rend que lorsqu'il se passe quelque chose (et que l'image est visible).
 */
const fragment = /* glsl */ `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uPlane;
uniform vec2 uImage;
uniform float uProgress;
uniform float uHover;
uniform float uPulse;
uniform vec2 uMouse;
uniform float uTime;
uniform float uVelocity;
varying vec2 vUv;
${BAYER}
vec2 coverUv(vec2 uv) {
  vec2 ratio = vec2(
    min((uPlane.x / uPlane.y) / (uImage.x / uImage.y), 1.0),
    min((uPlane.y / uPlane.x) / (uImage.y / uImage.x), 1.0)
  );
  return vec2(uv.x * ratio.x + (1.0 - ratio.x) * 0.5, uv.y * ratio.y + (1.0 - ratio.y) * 0.5);
}
void main() {
  vec2 uv = vUv;
  uv.y += sin(uv.x * 3.14159) * uVelocity * 0.045;
  uv = (uv - 0.5) * (1.0 - 0.05 * uHover) + 0.5;
  vec2 asp = vec2(uPlane.x / uPlane.y, 1.0);
  vec2 dv = (vUv - uMouse) * asp;
  float d = length(dv);
  float wave = sin(d * 26.0 - uTime * 4.0) * 0.005 * uHover * smoothstep(0.5, 0.0, d);
  uv += normalize(dv + 1e-5) / asp * wave;
  float cell = max(mix(36.0, 1.0, smoothstep(0.0, 0.85, uProgress)), 1.0 + 18.0 * uPulse);
  vec2 grid = uPlane / cell;
  vec2 q = cell > 1.5 ? (floor(uv * grid) + 0.5) / grid : uv;
  vec2 shift = dv / asp * 0.015 * uHover + vec2(uVelocity * 0.006, 0.0);
  vec3 col;
  col.r = texture2D(uTex, coverUv(q + shift)).r;
  col.g = texture2D(uTex, coverUv(q)).g;
  col.b = texture2D(uTex, coverUv(q - shift)).b;
  float th = bayer8(floor(vUv * uPlane / 6.0));
  float a = uProgress >= 0.999 ? 1.0 : step(th, uProgress * 1.1 - 0.05);
  gl_FragColor = vec4(col * a, a);
}
`

export interface DistortController {
  reveal: () => void
  dispose: () => void
}

export async function createDistortImage({
  container,
  canvas,
  src,
}: {
  container: HTMLElement
  canvas: HTMLCanvasElement
  src: string
}): Promise<DistortController> {
  const image = new Image()
  image.decoding = 'async'
  image.src = src
  await image.decode()

  const renderer = new Renderer({
    canvas,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
  })
  const gl = renderer.gl
  if (!gl || gl.isContextLost()) throw new Error('WebGL indisponible')
  gl.clearColor(0, 0, 0, 0)

  const texture = new Texture(gl, {
    image,
    generateMipmaps: false,
    minFilter: gl.LINEAR,
    magFilter: gl.LINEAR,
    wrapS: gl.CLAMP_TO_EDGE,
    wrapT: gl.CLAMP_TO_EDGE,
  })
  const uniforms = {
    uTex: { value: texture },
    uPlane: { value: new Vec2(1, 1) },
    uImage: { value: new Vec2(image.naturalWidth, image.naturalHeight) },
    uProgress: { value: 0 },
    uHover: { value: 0 },
    uPulse: { value: 0 },
    uMouse: { value: new Vec2(0.5, 0.5) },
    uTime: { value: 0 },
    uVelocity: { value: 0 },
  }
  const program = new Program(gl, { vertex: FULLSCREEN_VERTEX, fragment, uniforms, transparent: true, depthTest: false })
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })

  let dirty = true
  const resize = () => {
    const { width, height } = container.getBoundingClientRect()
    if (!width || !height) return
    renderer.setSize(width, height)
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    uniforms.uPlane.value.set(width, height)
    dirty = true
  }
  const ro = new ResizeObserver(resize)
  ro.observe(container)
  resize()

  let visible = false
  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting
      if (visible) dirty = true
    },
    { rootMargin: '15% 0px' },
  )
  io.observe(container)

  const mouseTarget = new Vec2(0.5, 0.5)
  const fine = hasFinePointer()
  const onMove = (e: PointerEvent) => {
    const r = container.getBoundingClientRect()
    mouseTarget.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height)
  }
  const onEnter = (e: PointerEvent) => {
    onMove(e)
    uniforms.uMouse.value.copy(mouseTarget)
    gsap.to(uniforms.uHover, { value: 1, duration: 0.9, ease: 'expo.out', overwrite: true })
    gsap.fromTo(uniforms.uPulse, { value: 1 }, { value: 0, duration: 0.9, ease: 'power3.out', overwrite: true })
  }
  const onLeave = () => gsap.to(uniforms.uHover, { value: 0, duration: 1.1, ease: 'expo.out', overwrite: true })
  if (fine) {
    container.addEventListener('pointermove', onMove)
    container.addEventListener('pointerenter', onEnter)
    container.addEventListener('pointerleave', onLeave)
  }

  let velocity = 0
  const tick = (time: number) => {
    if (!visible) return
    const target = gsap.utils.clamp(-1, 1, getScrollVelocity() / 40)
    velocity += (target - velocity) * 0.12
    const m = uniforms.uMouse.value
    m.x += (mouseTarget.x - m.x) * 0.12
    m.y += (mouseTarget.y - m.y) * 0.12
    uniforms.uVelocity.value = velocity
    uniforms.uTime.value = time
    const p = uniforms.uProgress.value
    const active =
      uniforms.uHover.value > 0.001 || uniforms.uPulse.value > 0.001 || Math.abs(velocity) > 0.002 || (p > 0 && p < 1)
    if (!active && !dirty) return
    dirty = false
    renderer.render({ scene: mesh })
  }
  gsap.ticker.add(tick)

  let revealed = false
  return {
    reveal() {
      if (revealed) return
      revealed = true
      gsap.to(uniforms.uProgress, { value: 1, duration: 1.9, ease: 'power2.inOut', onComplete: () => (dirty = true) })
    },
    dispose() {
      gsap.ticker.remove(tick)
      gsap.killTweensOf([uniforms.uProgress, uniforms.uHover, uniforms.uPulse])
      ro.disconnect()
      io.disconnect()
      container.removeEventListener('pointermove', onMove)
      container.removeEventListener('pointerenter', onEnter)
      container.removeEventListener('pointerleave', onLeave)
      gl.deleteTexture(texture.texture)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
