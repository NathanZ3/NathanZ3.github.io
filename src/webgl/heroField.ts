import { Mesh, Program, Renderer, Triangle, Vec2 } from 'ogl'
import { gsap } from '../lib/gsap'
import { hasFinePointer } from '../lib/env'
import { BAYER, FULLSCREEN_VERTEX, hexToVec3 } from './glsl'

/**
 * Champ « signal » du hero : un bruit fBm à domaine déformé, tramé en Bayer 8×8,
 * rendu à raison d'UN pixel par cellule puis agrandi net en CSS (image-rendering: pixelated).
 * Coût GPU dérisoire (~40 000 pixels au lieu de plusieurs millions), look matrice LED.
 * Le curseur agit comme une lentille qui allume les points en orange.
 */
const fragment = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uHover;
uniform float uIntro;
uniform float uScroll;
uniform vec3 uPaper;
uniform vec3 uAccent;
${BAYER}
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 uv = (cell + 0.5) / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = uTime * 0.045;
  vec2 q = vec2(fbm(p * 1.4 + vec2(t, -t * 0.6)), fbm(p * 1.4 + vec2(-t * 0.5, t) + 5.2));
  float f = fbm(p * 1.15 + q * 1.7 + vec2(0.0, uScroll * 1.2));
  vec2 m = vec2(uMouse.x * aspect, uMouse.y);
  float lens = smoothstep(0.36, 0.0, length(p - m)) * uHover;
  // Composition : plus dense à droite et en bas, le haut-gauche reste calme pour le texte.
  float bias = smoothstep(0.15, 1.0, uv.x) * 0.5 + smoothstep(0.9, 0.0, uv.y) * 0.22;
  float v = clamp(f * 1.3 - 0.42 + bias * 0.5 + lens * 0.6, 0.0, 1.0);
  // Apparition : balayage du bas vers le haut.
  v *= 1.0 - smoothstep(uIntro * 1.4 - 0.4, uIntro * 1.4, uv.y);
  float on = step(bayer8(cell) + 0.01, v);
  float a = on * mix(0.17, 0.95, lens);
  vec3 col = mix(uPaper, uAccent, smoothstep(0.05, 0.5, lens));
  gl_FragColor = vec4(col * a, a);
}
`

export function createHeroField(canvas: HTMLCanvasElement, { animate }: { animate: boolean }) {
  const host = canvas.parentElement as HTMLElement
  const renderer = new Renderer({ canvas, dpr: 1, alpha: true, premultipliedAlpha: true, antialias: false, depth: false })
  const gl = renderer.gl
  gl.clearColor(0, 0, 0, 0)

  const uniforms = {
    uRes: { value: new Vec2(1, 1) },
    uTime: { value: 0 },
    uMouse: { value: new Vec2(0.72, 0.4) },
    uHover: { value: 0 },
    uIntro: { value: animate ? 0 : 1 },
    uScroll: { value: 0 },
    uPaper: { value: hexToVec3('#eae6dd') },
    uAccent: { value: hexToVec3('#ff5a1f') },
  }
  const program = new Program(gl, { vertex: FULLSCREEN_VERTEX, fragment, uniforms, transparent: true, depthTest: false })
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })

  const resize = () => {
    const { width, height } = host.getBoundingClientRect()
    const cell = window.innerWidth < 768 ? 5 : 6
    const cols = Math.ceil(width / cell)
    const rows = Math.ceil(height / cell)
    renderer.setSize(cols, rows)
    canvas.style.width = `${cols * cell}px`
    canvas.style.height = `${rows * cell}px`
    canvas.style.setProperty('--cell', `${cell}px`)
    uniforms.uRes.value.set(cols, rows)
    if (!animate) renderer.render({ scene: mesh })
  }
  const ro = new ResizeObserver(resize)
  ro.observe(host)
  resize()

  if (!animate) {
    renderer.render({ scene: mesh })
    return () => {
      ro.disconnect()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }

  // Souris : lentille qui suit le curseur. Écran tactile : la lentille dérive seule.
  const fine = hasFinePointer()
  const target = new Vec2(0.72, 0.4)
  const onMove = (e: PointerEvent) => {
    const r = host.getBoundingClientRect()
    target.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height)
    gsap.to(uniforms.uHover, { value: 1, duration: 0.8, ease: 'expo.out', overwrite: true })
  }
  const onLeave = () => gsap.to(uniforms.uHover, { value: 0, duration: 1.2, ease: 'expo.out', overwrite: true })
  if (fine) {
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
  } else {
    uniforms.uHover.value = 0.85
  }

  let visible = true
  const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
  io.observe(host)

  const tick = (time: number) => {
    if (!visible) return
    uniforms.uTime.value = time
    if (!fine) target.set(0.62 + Math.sin(time * 0.35) * 0.22, 0.42 + Math.cos(time * 0.27) * 0.2)
    const m = uniforms.uMouse.value
    m.x += (target.x - m.x) * 0.08
    m.y += (target.y - m.y) * 0.08
    const r = host.getBoundingClientRect()
    uniforms.uScroll.value = Math.min(Math.max(-r.top / Math.max(r.height, 1), 0), 1)
    renderer.render({ scene: mesh })
  }
  gsap.ticker.add(tick)
  gsap.to(uniforms.uIntro, { value: 1, duration: 2.6, ease: 'power2.out' })

  return () => {
    gsap.ticker.remove(tick)
    gsap.killTweensOf([uniforms.uHover, uniforms.uIntro])
    ro.disconnect()
    io.disconnect()
    host.removeEventListener('pointermove', onMove)
    host.removeEventListener('pointerleave', onLeave)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}
