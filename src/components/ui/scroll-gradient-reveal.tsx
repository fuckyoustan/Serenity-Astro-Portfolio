import * as React from 'react'
import { useEffect, useRef, useState } from 'react'

/**
 * Scroll-driven rising hill reveal.
 *
 * WebGL renders the gradient and a plain fade is used when WebGL is unavailable.
 * The text remains in the DOM so the section stays understandable to assistive
 * technology and to users who prefer reduced motion.
 */

type TextPosition = 'top-left' | 'top-center' | 'center' | 'bottom-left' | 'bottom-center'

export interface ScrollGradientRevealProps {
  beforeColor?: string
  gradient?: string[]
  afterColor?: string
  scrollLength?: number
  waveHeight?: number
  waveWidth?: number
  wavePosition?: number
  softness?: number
  grain?: number
  smoothness?: number
  beforeText?: string
  beforeText2?: string
  beforeTextColor?: string
  beforeTextColor2?: string
  beforePosition?: TextPosition
  afterText?: string
  afterText2?: string
  afterTextColor?: string
  afterTextColor2?: string
  afterPosition?: TextPosition
  fontSize?: number
  tabletFontSize?: number
  phoneFontSize?: number
  fontWeight?: number
  fontFamily?: string
  letterSpacing?: string
  lineHeight?: string | number
  label?: string
  className?: string
  style?: React.CSSProperties
}

const MAX_COLORS = 8

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

function smooth(a: number, b: number, value: number) {
  const t = clamp01((value - a) / (b - a))
  return t * t * (3 - 2 * t)
}

const revealOf = (raw: number) => clamp01(raw / 0.85)

let colorCtx: CanvasRenderingContext2D | null = null

function toRGB(input: string): [number, number, number] {
  let value = String(input || '#000').trim()
  if (!colorCtx) colorCtx = document.createElement('canvas').getContext('2d')
  if (colorCtx) {
    colorCtx.fillStyle = '#000'
    colorCtx.fillStyle = value
    value = String(colorCtx.fillStyle)
  }
  if (value[0] === '#') {
    const number = parseInt(value.slice(1, 7), 16)
    return [((number >> 16) & 255) / 255, ((number >> 8) & 255) / 255, (number & 255) / 255]
  }
  const numbers = value.match(/[\d.]+/g)
  if (numbers && numbers.length >= 3) return [+numbers[0] / 255, +numbers[1] / 255, +numbers[2] / 255]
  return [0, 0, 0]
}

const VERT = 'attribute vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }'
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uP;
uniform vec3 uCol[${MAX_COLORS}];
uniform float uCount;
uniform float uAmp;
uniform float uWidth;
uniform float uCenter;
uniform float uBand;
uniform float uGrain;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 ramp(float t){
  float seg = t * (uCount - 1.0);
  vec3 c = uCol[0];
  for (int i = 1; i < ${MAX_COLORS}; i++) {
    if (float(i) < uCount) {
      float k = clamp(seg - float(i - 1), 0.0, 1.0);
      c = mix(c, uCol[i], k);
    }
  }
  return c;
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float p = clamp(uP, 0.0, 1.0);
  float g = clamp(p / 0.5, 0.0, 1.0);
  float grow = 1.0 - (1.0 - g) * (1.0 - g);
  float rise = p * p * (3.0 - 2.0 * p);
  rise = pow(rise, 1.35);
  float aspect = uRes.x / uRes.y;
  float w = uWidth * clamp(1.6 / aspect, 1.0, 1.9);
  float a = (uv.x - uCenter) / max(w, 0.01);
  float bell = exp(-a * a);
  float edge = rise * (1.0 + uBand + 0.02) + uAmp * grow * bell;
  float t = clamp((edge - uv.y) / max(uBand, 0.001), 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  vec3 col = ramp(t);
  col += (hash(gl_FragCoord.xy + fract(uP * 97.0)) - 0.5) * (uGrain / 255.0);
  gl_FragColor = vec4(col, 1.0);
}
`

interface GLState {
  gl: WebGLRenderingContext
  prog: WebGLProgram
  vs: WebGLShader
  fs: WebGLShader
  buf: WebGLBuffer
  u: Record<string, WebGLUniformLocation | null>
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

function freeGL(
  gl: WebGLRenderingContext,
  parts: { prog?: WebGLProgram | null; vs?: WebGLShader | null; fs?: WebGLShader | null; buf?: WebGLBuffer | null },
) {
  if (gl.isContextLost()) return
  gl.useProgram(null)
  if (parts.prog) {
    if (parts.vs) gl.detachShader(parts.prog, parts.vs)
    if (parts.fs) gl.detachShader(parts.prog, parts.fs)
    gl.deleteProgram(parts.prog)
  }
  if (parts.vs) gl.deleteShader(parts.vs)
  if (parts.fs) gl.deleteShader(parts.fs)
  if (parts.buf) gl.deleteBuffer(parts.buf)
}

function initGL(canvas: HTMLCanvasElement): GLState | null {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false })
  if (!gl) return null
  const vs = compile(gl, gl.VERTEX_SHADER, VERT)
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
  const prog = vs && fs ? gl.createProgram() : null
  if (!vs || !fs || !prog) {
    freeGL(gl, { vs, fs, prog })
    return null
  }
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    freeGL(gl, { vs, fs, prog })
    return null
  }
  gl.useProgram(prog)
  const buf = gl.createBuffer()
  if (!buf) {
    freeGL(gl, { vs, fs, prog })
    return null
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const location = gl.getAttribLocation(prog, 'aPos')
  gl.enableVertexAttribArray(location)
  gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0)
  const uniforms: Record<string, WebGLUniformLocation | null> = {}
  ;['uRes', 'uP', 'uCol', 'uCount', 'uAmp', 'uWidth', 'uCenter', 'uBand', 'uGrain'].forEach(
    (name) => (uniforms[name] = gl.getUniformLocation(prog, name)),
  )
  return { gl, prog, vs, fs, buf, u: uniforms }
}

function placement(position: TextPosition) {
  const center = position === 'center'
  const top = position.startsWith('top')
  const centeredX = center || position.endsWith('center')
  const padding = 'clamp(20px, 3.5vw, 48px)'
  const style: React.CSSProperties = {
    left: centeredX ? '50%' : padding,
    right: centeredX ? 'auto' : padding,
    top: center ? '50%' : top ? padding : 'auto',
    bottom: !center && !top ? padding : 'auto',
    textAlign: centeredX ? 'center' : 'left',
    maxWidth: centeredX ? '90%' : undefined,
    width: centeredX ? 'max-content' : undefined,
  }
  const base = `translate(${centeredX ? '-50%' : '0'}, ${center ? '-50%' : '0'})`
  return { style, base }
}

export function ScrollGradientReveal({
  beforeColor = '#fff7f5',
  gradient = ['#ffd6d2', '#ff8a80', '#c8323c', '#501017'],
  afterColor = '#1d1012',
  scrollLength = 2.5,
  waveHeight = 0.6,
  waveWidth = 0.25,
  wavePosition = 0.5,
  softness = 0.38,
  grain = 4,
  smoothness = 0.12,
  beforeText = 'Scroll to',
  beforeText2 = 'tune the signal',
  beforeTextColor = '#321417',
  beforeTextColor2 = 'rgba(50, 20, 23, 0.52)',
  beforePosition = 'center',
  afterText = 'Performance',
  afterText2 = 'below the app layer',
  afterTextColor = '#fff7f5',
  afterTextColor2 = 'rgba(255, 247, 245, 0.62)',
  afterPosition = 'center',
  fontSize = 56,
  tabletFontSize = 48,
  phoneFontSize = 34,
  fontWeight = 600,
  fontFamily,
  letterSpacing = '-0.06em',
  lineHeight = 1.05,
  label = 'Scroll gradient reveal',
  className = '',
  style,
}: ScrollGradientRevealProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fadeRef = useRef<HTMLDivElement>(null)
  const beforeRef = useRef<HTMLDivElement>(null)
  const afterRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(1200)
  const [noGL, setNoGL] = useState(false)

  const colorList = [beforeColor, ...gradient.filter(Boolean).slice(0, MAX_COLORS - 2), afterColor]
  const settings = {
    colorKey: colorList.join('|'),
    colorList,
    waveHeight,
    waveWidth,
    wavePosition,
    softness,
    grain,
    smoothness,
    beforeBase: placement(beforePosition).base,
    afterBase: placement(afterPosition).base,
  }
  const settingsRef = useRef(settings)
  settingsRef.current = settings
  const redrawRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    redrawRef.current?.()
  })

  useEffect(() => {
    const track = trackRef.current
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!track || !stage || !canvas) return

    let gl = initGL(canvas)
    if (!gl) setNoGL(true)
    let shown = 0
    let target = 0
    let raf = 0
    let visible = true
    let colorsFor = ''
    let colors = new Float32Array(MAX_COLORS * 3)
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)') ?? null

    const draw = () => {
      const current = settingsRef.current
      const reveal = revealOf(shown)
      if (!gl && fadeRef.current) fadeRef.current.style.opacity = String(reveal)
      if (!gl) return
      if (colorsFor !== current.colorKey) {
        colors = new Float32Array(MAX_COLORS * 3)
        current.colorList.forEach((color, index) => colors.set(toRGB(color), index * 3))
        colorsFor = current.colorKey
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const canvasWidth = Math.max(1, Math.round(canvas.clientWidth * dpr))
      const canvasHeight = Math.max(1, Math.round(canvas.clientHeight * dpr))
      if (canvas.width !== canvasWidth || canvas.height !== canvasHeight) {
        canvas.width = canvasWidth
        canvas.height = canvasHeight
      }
      const { gl: context, u } = gl
      context.viewport(0, 0, canvasWidth, canvasHeight)
      context.uniform2f(u.uRes, canvasWidth, canvasHeight)
      context.uniform1f(u.uP, reveal)
      context.uniform3fv(u.uCol, colors)
      context.uniform1f(u.uCount, current.colorList.length)
      context.uniform1f(u.uAmp, current.waveHeight)
      context.uniform1f(u.uWidth, current.waveWidth)
      context.uniform1f(u.uCenter, current.wavePosition)
      context.uniform1f(u.uBand, Math.max(0.02, current.softness))
      context.uniform1f(u.uGrain, current.grain)
      context.drawArrays(context.TRIANGLES, 0, 3)
    }

    const place = (element: HTMLDivElement | null, base: string, opacity: number, shift: number, blur: number) => {
      if (!element) return
      element.style.opacity = String(opacity)
      element.style.transform = `${base} translateY(${shift}px)`
      element.style.filter = blur > 0.05 ? `blur(${blur}px)` : 'none'
    }

    const moveText = () => {
      const current = settingsRef.current
      const reveal = revealOf(shown)
      const out = smooth(0.12, 0.45, reveal)
      const inn = smooth(0.78, 1, reveal)
      const motionScale = reducedMotion?.matches ? 0 : 1
      place(beforeRef.current, current.beforeBase, 1 - out, -out * 24 * motionScale, out * 6 * motionScale)
      place(afterRef.current, current.afterBase, inn, (1 - inn) * 24 * motionScale, (1 - inn) * 6 * motionScale)
    }

    const read = () => {
      const rect = track.getBoundingClientRect()
      const total = rect.height - stage.offsetHeight
      target = total > 0 ? clamp01(-rect.top / total) : 0
    }

    const tick = () => {
      raf = 0
      const current = settingsRef.current
      const factor = reducedMotion?.matches ? 1 : 1 - clamp01(current.smoothness) * 0.9
      const difference = target - shown
      shown = Math.abs(difference) < 0.0005 ? target : shown + difference * factor
      draw()
      moveText()
      if (shown !== target) raf = requestAnimationFrame(tick)
    }

    const kick = () => {
      if (!visible) return
      read()
      if (!raf) raf = requestAnimationFrame(tick)
    }

    redrawRef.current = () => {
      draw()
      moveText()
    }

    const io = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) kick()
    })
    io?.observe(track)

    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => {
      setWidth(stage.getBoundingClientRect().width || 1200)
      draw()
      kick()
    })
    ro?.observe(stage)

    const onLost = (event: Event) => {
      event.preventDefault()
      gl = null
      setNoGL(true)
    }

    canvas.addEventListener('webglcontextlost', onLost)
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick)
    read()
    shown = target
    tick()

    return () => {
      redrawRef.current = null
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
      canvas.removeEventListener('webglcontextlost', onLost)
      io?.disconnect()
      ro?.disconnect()
      if (raf) cancelAnimationFrame(raf)
      if (gl) freeGL(gl.gl, gl)
      gl = null
    }
  }, [])

  const before = placement(beforePosition)
  const after = placement(afterPosition)
  const size = width >= 1200 ? fontSize : width >= 810 ? tabletFontSize : phoneFontSize
  const textStyle: React.CSSProperties = { fontSize: size, fontWeight, fontFamily, letterSpacing, lineHeight }
  const showBefore = Boolean(beforeText || beforeText2)
  const showAfter = Boolean(afterText || afterText2)

  return (
    <section aria-label={label} className={`relative block w-full ${className}`} style={style}>
      <div ref={trackRef} className="relative w-full" style={{ height: `${Math.max(1.5, scrollLength) * 100}vh` }}>
        <div ref={stageRef} className="sticky top-0 h-screen w-full overflow-hidden [height:100lvh]" style={{ background: beforeColor }}>
          <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block h-full w-full" style={{ display: noGL ? 'none' : 'block' }} />
          <div ref={fadeRef} aria-hidden="true" className="absolute inset-0" style={{ background: afterColor, opacity: 0, display: noGL ? 'block' : 'none' }} />
          {showBefore && (
            <div ref={beforeRef} className="pointer-events-none absolute will-change-[opacity,transform]" style={{ ...before.style, ...textStyle, transform: before.base }}>
              {beforeText && <p className="m-0" style={{ color: beforeTextColor }}>{beforeText}</p>}
              {beforeText2 && <p className="m-0" style={{ color: beforeTextColor2 }}>{beforeText2}</p>}
            </div>
          )}
          {showAfter && (
            <div ref={afterRef} className="pointer-events-none absolute will-change-[opacity,transform]" style={{ ...after.style, ...textStyle, transform: after.base, opacity: 0 }}>
              {afterText && <p className="m-0" style={{ color: afterTextColor }}>{afterText}</p>}
              {afterText2 && <p className="m-0" style={{ color: afterTextColor2 }}>{afterText2}</p>}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ScrollGradientReveal
