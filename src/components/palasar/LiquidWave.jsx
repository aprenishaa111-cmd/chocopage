import { useEffect, useRef } from 'react'

function hexToRgb(hex) {
  const cleaned = hex.replace('#', '')
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((char) => char + char)
          .join('')
      : cleaned
  const value = Number.parseInt(full, 16)
  if (Number.isNaN(value)) return { r: 201, g: 151, b: 79 }
  return { r: (value >> 16) & 255, g: (value >> 8) & 255, b: value & 255 }
}

const lerp = (from, to, amount) => from + (to - from) * amount
const mix = (a, b, amount) => ({
  r: lerp(a.r, b.r, amount),
  g: lerp(a.g, b.g, amount),
  b: lerp(a.b, b.b, amount),
})
const rgba = (color, alpha = 1) =>
  `rgba(${Math.round(color.r)}, ${Math.round(color.g)}, ${Math.round(color.b)}, ${alpha})`

export default function LiquidWave({ accent, background, pulse, reducedMotion }) {
  const canvasRef = useRef(null)
  const targetRef = useRef({ accent: hexToRgb(accent), background: hexToRgb(background) })
  const splashRef = useRef(0)
  const previousPulseRef = useRef(pulse)
  const renderStaticRef = useRef(null)

  useEffect(() => {
    targetRef.current = { accent: hexToRgb(accent), background: hexToRgb(background) }
    if (previousPulseRef.current !== pulse) {
      previousPulseRef.current = pulse
      splashRef.current = 1
    }
    if (reducedMotion && renderStaticRef.current) renderStaticRef.current()
  }, [accent, background, pulse, reducedMotion])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = 1
    let height = 1
    let raf = 0
    let phase = 0.6
    let last = performance.now()
    let currentAccent = { ...targetRef.current.accent }
    let currentBackground = { ...targetRef.current.background }
    let currentSplash = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawLayer = (offset, amplitude, baseY, fill) => {
      ctx.beginPath()
      ctx.moveTo(-24, height + 24)
      for (let x = -24; x <= width + 24; x += 10) {
        const y =
          baseY +
          Math.sin(x * 0.0075 + phase + offset) * amplitude +
          Math.sin(x * 0.017 - phase * 1.25 + offset * 1.7) * amplitude * 0.42
        ctx.lineTo(x, y)
      }
      ctx.lineTo(width + 24, height + 24)
      ctx.closePath()
      ctx.fillStyle = fill
      ctx.fill()
    }

    const draw = (delta = 0.016) => {
      const target = targetRef.current
      if (!reducedMotion) {
        // Time-based blending so the liquid colour keeps pace on slower devices too.
        const blend = 1 - Math.exp(-delta * 4.2)
        currentAccent = mix(currentAccent, target.accent, blend)
        currentBackground = mix(currentBackground, target.background, blend)
      }
      currentSplash = splashRef.current
      const swell = 1 + currentSplash * 1.3

      ctx.clearRect(0, 0, width, height)

      const backColor = mix(currentAccent, currentBackground, 0.32)
      const deepColor = mix(currentAccent, { r: 0, g: 0, b: 0 }, 0.18)
      const frontColor = mix(currentAccent, currentBackground, 0.1)

      drawLayer(0, height * 0.062 * swell, height * 0.4, rgba(backColor, 0.6))
      drawLayer(1.7, height * 0.075 * swell, height * 0.52, rgba(currentAccent, 0.84))
      drawLayer(3.1, height * 0.052 * swell, height * 0.68, rgba(frontColor, 0.94))

      const highlight = ctx.createLinearGradient(0, height * 0.36, 0, height)
      highlight.addColorStop(0, 'rgba(255, 255, 255, 0.16)')
      highlight.addColorStop(0.45, 'rgba(255, 255, 255, 0)')
      highlight.addColorStop(1, rgba(deepColor, 0.22))
      ctx.fillStyle = highlight
      ctx.fillRect(0, height * 0.36, width, height * 0.64)
      // Keep the gentle bottom shading but re-draw the moving silhouettes on top.
      drawLayer(1.7, height * 0.075 * swell, height * 0.52, rgba(currentAccent, 0.84))
      drawLayer(3.1, height * 0.052 * swell, height * 0.68, rgba(frontColor, 0.94))

      if (!reducedMotion && splashRef.current > 0) {
        splashRef.current = Math.max(0, splashRef.current - delta * 1.35)
      }
    }

    const renderStatic = () => {
      const target = targetRef.current
      currentAccent = { ...target.accent }
      currentBackground = { ...target.background }
      splashRef.current = 0
      currentSplash = 0
      phase = 0.85
      draw()
    }
    renderStaticRef.current = renderStatic

    resize()
    const observer = new ResizeObserver(() => {
      resize()
      draw()
    })
    observer.observe(canvas)

    if (reducedMotion) {
      renderStatic()
      return () => {
        observer.disconnect()
        renderStaticRef.current = null
      }
    }

    const loop = (now) => {
      const delta = Math.min(0.25, Math.max(0.001, (now - last) / 1000))
      last = now
      phase += delta * 0.85
      draw(delta)
      raf = window.requestAnimationFrame(loop)
    }
    raf = window.requestAnimationFrame(loop)

    return () => {
      window.cancelAnimationFrame(raf)
      observer.disconnect()
      renderStaticRef.current = null
    }
  }, [reducedMotion])

  return <canvas ref={canvasRef} className="ph-wave-canvas" aria-hidden="true" />
}
