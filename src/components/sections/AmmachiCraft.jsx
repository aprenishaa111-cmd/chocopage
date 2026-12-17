import { createRef, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, CookingPot } from 'lucide-react'
import { gsap } from '../../lib/gsap'

const STEPS = [
  {
    id: 'crate',
    label: 'The orchard',
    heading: (
      <>
        Handpicked at dawn.
        <br />
        <em>Crate-fresh mangoes.</em>
      </>
    ),
    body: 'Sun-ripe mangoes arrive in wooden crates, firm and tangy — each one chosen by hand for Ammachi’s Sweet & Spicy Mango Pickle.',
    notes: ['Sun-ripe mangoes', 'Handpicked', 'Small batches'],
  },
  {
    id: 'slice',
    label: 'The spice',
    heading: (
      <>
        Cut by hand.
        <br />
        <em>Tossed with spice.</em>
      </>
    ),
    body: 'Each mango is sliced into generous pieces, then tossed with chilli, mustard, turmeric and cold-pressed oil until every piece glistens with masala.',
    notes: ['Hand-cut pieces', 'Stone-ground masala', 'Cold-pressed oil'],
  },
  {
    id: 'jar',
    label: 'The slow seal',
    heading: (
      <>
        Filled to the brim.
        <br />
        <em>Sealed with patience.</em>
      </>
    ),
    body: 'Layer by layer, the spiced mango and oil settle into the jar. A brass lid closes tight — locking in the tang, the warmth and a little touch of love.',
    notes: ['Slow-cooked', 'Sealed fresh', 'Ready for your table'],
  },
]

const RAIL_STEPS = [
  { id: 'crate', num: '01', label: 'Crate' },
  { id: 'slice', num: '02', label: 'Slice & spice' },
  { id: 'jar', num: '03', label: 'Fill & seal' },
]

const FALLBACK_DURATION = 5.1667
const STEP = 1 / 3
const B1 = STEP
const B2 = STEP * 2
const CLIP_FADE = 0.018

const SCENE_POSTERS = {
  crate: '/ammachi/crate-mangoes-poster.jpg',
  slice: '/ammachi/slice-spices-poster.jpg',
  jar: '/ammachi/jar-fill-lid-start.jpg',
}
const JAR_SEALED_POSTER = '/ammachi/jar-fill-lid-poster.jpg'

const clamp01 = (value) => Math.min(1, Math.max(0, value))

function smoothstep(edge0, edge1, value) {
  const t = clamp01((value - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

function localInStep(p, index) {
  return clamp01((p - index * STEP) / STEP)
}

function fillStateFor(p) {
  if (p < B1) return 'Mangoes in the crate'
  if (p < B2) return 'Sliced & spiced'
  const local = localInStep(p, 2)
  if (local < 0.28) return 'Filling the jar'
  if (local < 0.72) return 'Sealing the lid'
  return 'Sealed with love'
}

function sceneFor(p) {
  if (p < B1) {
    return localInStep(p, 0) < 0.52
      ? 'A crate of mangoes arrives from the orchard'
      : 'Crate-fresh mangoes, revealed one by one'
  }
  if (p < B2) {
    return localInStep(p, 1) < 0.48
      ? 'Whole mangoes meet stone-ground spice'
      : 'Cut into pieces, tossed with chilli, mustard & turmeric'
  }
  const local = localInStep(p, 2)
  if (local < 0.3) return 'Mango, masala and oil fill the jar'
  if (local < 0.72) return 'A brass lid closes over the slow-cooked pickle'
  return 'Sealed and ready for your table'
}

function hintFor(p) {
  if (p < B1 - 0.02) return 'Scroll — the crate reveals the mangoes'
  if (p < B2 - 0.02) return 'Keep scrolling — next, slice & spice'
  if (p < B2 + 0.025) return 'One more step — fill & seal the jar'
  if (localInStep(p, 2) < 0.7) return 'Keep scrolling — the lid seals next'
  return 'Up next — All Products'
}

function drawCover(ctx, source, sourceWidth, sourceHeight, dx, dy, dw, dh, zoom = 1, shiftX = 0) {
  if (!source || !sourceWidth || !sourceHeight) return false
  const sourceRatio = sourceWidth / sourceHeight
  const destRatio = dw / dh
  let cropWidth
  let cropHeight
  if (sourceRatio > destRatio) {
    cropHeight = sourceHeight / zoom
    cropWidth = cropHeight * destRatio
  } else {
    cropWidth = sourceWidth / zoom
    cropHeight = cropWidth / destRatio
  }
  const sx = (sourceWidth - cropWidth) / 2 + shiftX * cropWidth
  const sy = (sourceHeight - cropHeight) / 2
  ctx.drawImage(source, sx, sy, cropWidth, cropHeight, dx, dy, dw, dh)
  return true
}

function cacheFrame(entry) {
  const el = entry?.el
  const cache = entry?.cache
  if (!el || !cache || el.readyState < 2 || el.seeking || !el.videoWidth) return
  if (entry.cachedTime === el.currentTime) return
  if (cache.width !== el.videoWidth || cache.height !== el.videoHeight) {
    cache.width = el.videoWidth
    cache.height = el.videoHeight
  }
  const cacheCtx = cache.getContext('2d')
  if (!cacheCtx) return
  cacheCtx.drawImage(el, 0, 0)
  entry.cachedTime = el.currentTime
  entry.cacheReady = true
}

function drawMediaOrPoster(ctx, entry, image, dx, dy, dw, dh, zoom, shiftX = 0) {
  const el = entry?.el
  if (el && el.readyState >= 2 && el.videoWidth > 0) {
    // Mid-seek the element can expose a blank frame; hold the last decoded frame instead of a poster.
    if (el.seeking && entry.cacheReady) {
      drawCover(ctx, entry.cache, el.videoWidth, el.videoHeight, dx, dy, dw, dh, zoom, shiftX)
      return
    }
    drawCover(ctx, el, el.videoWidth, el.videoHeight, dx, dy, dw, dh, zoom, shiftX)
    cacheFrame(entry)
    return
  }
  if (image && image.complete && image.naturalWidth > 0) {
    drawCover(ctx, image, image.naturalWidth, image.naturalHeight, dx, dy, dw, dh, zoom, shiftX)
    return
  }
  ctx.fillStyle = '#8f1115'
  ctx.fillRect(dx, dy, dw, dh)
}

function StepCopy({ step, index }) {
  return (
    <>
      <p className="ac-step-label">
        <span>Step 0{index + 1}</span>
        {step.label}
      </p>
      <h3>{step.heading}</h3>
      <p className="ac-body">{step.body}</p>
      <ul className="ac-notes" aria-label="Craft notes">
        {step.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      {index === STEPS.length - 1 && (
        <a className="ac-cta" href="#collection">
          Explore all products
          <ArrowDown size={14} strokeWidth={2.4} aria-hidden="true" />
        </a>
      )}
    </>
  )
}

function StaticCraft() {
  return (
    <section id="heritage" className="ac-section ac-section-static" aria-labelledby="ac-title">
      <div className="container-wide ac-static-inner">
        <div className="ac-static-copy">
          <p className="ac-kicker">
            <span className="ac-kicker-index">02</span>
            <span className="ac-kicker-rule" aria-hidden="true" />
            <span>Ammachi&apos;s Recipe · The Craft</span>
          </p>
          <h2 id="ac-title" className="ac-title">
            From crate to jar, <em>the slow way.</em>
          </h2>
          <p className="ac-static-lead">
            Three unhurried steps turn sun-ripe mangoes and stone-ground spice into a jar of Ammachi&apos;s Sweet &amp;
            Spicy Mango Pickle.
          </p>

          <div className="ac-static-steps">
            {STEPS.map((step, index) => (
              <article className="ac-static-step" key={step.id}>
                <StepCopy step={step} index={index} />
              </article>
            ))}
          </div>
        </div>

        <div className="ac-static-gallery">
          <figure className="ac-static-jar">
            <img
              src={JAR_SEALED_POSTER}
              alt="A sealed jar of Ammachi's Sweet & Spicy Mango Pickle beside a whole green mango"
              width="1344"
              height="768"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Sealed with patience · Sweet &amp; Spicy Mango Pickle</figcaption>
          </figure>
          <div className="ac-static-pair">
            <figure>
              <img
                src={SCENE_POSTERS.crate}
                alt="Sun-ripe green mangoes piled in a wooden crate"
                width="1344"
                height="768"
                loading="lazy"
                decoding="async"
              />
              <figcaption>01 · Mangoes in the crate</figcaption>
            </figure>
            <figure>
              <img
                src={SCENE_POSTERS.slice}
                alt="Hand-cut mango pieces tossed with chilli, mustard and turmeric"
                width="1344"
                height="768"
                loading="lazy"
                decoding="async"
              />
              <figcaption>02 · Sliced &amp; spiced by hand</figcaption>
            </figure>
          </div>
          <div className="ac-static-meter" aria-hidden="true">
            <div className="ac-meter-head">
              <span className="ac-meter-title">
                <CookingPot size={13} aria-hidden="true" />
                The making
              </span>
              <span className="ac-meter-value">
                <b>100%</b> · Sealed with love
              </span>
            </div>
            <div className="ac-meter-track">
              <span className="ac-meter-bar ac-meter-bar-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function AmmachiCraft() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  const sectionRef = useRef(null)
  const scrollerRef = useRef(null)
  const pinRef = useRef(null)
  const frameRef = useRef(null)
  const canvasRef = useRef(null)

  const crateVideoRef = useRef(null)
  const sliceVideoRef = useRef(null)
  const jarVideoRef = useRef(null)

  const panelRefs = useMemo(() => [createRef(), createRef(), createRef()], [])
  const railRefs = useMemo(() => [createRef(), createRef(), createRef()], [])
  const railFillRefs = useMemo(() => [createRef(), createRef(), createRef()], [])

  const meterBarRef = useRef(null)
  const percentRef = useRef(null)
  const fillStateRef = useRef(null)
  const sceneChipRef = useRef(null)
  const hintRef = useRef(null)

  const progressRef = useRef(0)
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 })
  const ctxRef = useRef(null)
  const mediaRef = useRef({})
  const postersRef = useRef({})
  const drawRef = useRef(() => {})

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reduced) return undefined

    const section = sectionRef.current
    const scroller = scrollerRef.current
    const pin = pinRef.current
    const frame = frameRef.current
    const canvas = canvasRef.current
    if (!section || !scroller || !pin || !frame || !canvas) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined
    ctxRef.current = ctx

    let disposed = false

    const makeEntry = (el) => ({
      el,
      duration: FALLBACK_DURATION,
      target: 0.03,
      cache: document.createElement('canvas'),
      cacheReady: false,
      cachedTime: -1,
    })
    const media = {
      crate: makeEntry(crateVideoRef.current),
      slice: makeEntry(sliceVideoRef.current),
      jar: makeEntry(jarVideoRef.current),
    }
    mediaRef.current = media

    const posters = {}
    Object.entries(SCENE_POSTERS).forEach(([key, src]) => {
      const image = new Image()
      image.decoding = 'async'
      image.onload = () => drawRef.current()
      image.src = src
      posters[key] = image
    })
    postersRef.current = posters

    // Strict sequence: crate-mangoes → slice-spices → jar-fill-lid. Jar never appears before its step.
    const draw = () => {
      const activeCtx = ctxRef.current
      const { w, h, dpr } = sizeRef.current
      if (!activeCtx || w < 2 || h < 2) return

      const p = progressRef.current
      const currentMedia = mediaRef.current
      const images = postersRef.current

      activeCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
      activeCtx.clearRect(0, 0, w, h)
      activeCtx.fillStyle = '#7a1014'
      activeCtx.fillRect(0, 0, w, h)

      const crateWeight = 1 - smoothstep(B1 - CLIP_FADE, B1 + CLIP_FADE, p)
      const jarWeight = smoothstep(B2 - CLIP_FADE, B2 + CLIP_FADE, p)
      const sliceWeight = clamp01(1 - crateWeight - jarWeight)

      const paintScene = (name, posterKey, weight, zoom, shiftX) => {
        if (weight <= 0.002) return
        activeCtx.save()
        activeCtx.globalAlpha = weight
        drawMediaOrPoster(activeCtx, currentMedia[name], images[posterKey], 0, 0, w, h, zoom, shiftX)
        activeCtx.restore()
      }

      paintScene('crate', 'crate', crateWeight, 1.03, -0.02)
      paintScene('slice', 'slice', sliceWeight, 1.03, 0)
      paintScene('jar', 'jar', jarWeight, 1.0, -0.07)

      // Soft gradients keep the floating labels legible over each clip.
      const topShade = activeCtx.createLinearGradient(0, 0, 0, h * 0.25)
      topShade.addColorStop(0, 'rgba(37, 7, 9, 0.42)')
      topShade.addColorStop(1, 'rgba(37, 7, 9, 0)')
      activeCtx.fillStyle = topShade
      activeCtx.fillRect(0, 0, w, h * 0.25)

      const bottomShade = activeCtx.createLinearGradient(0, h * 0.64, 0, h)
      bottomShade.addColorStop(0, 'rgba(33, 8, 8, 0)')
      bottomShade.addColorStop(1, 'rgba(33, 8, 8, 0.58)')
      activeCtx.fillStyle = bottomShade
      activeCtx.fillRect(0, h * 0.64, w, h * 0.36)
    }
    drawRef.current = draw

    const resizeCanvas = () => {
      const rect = frame.getBoundingClientRect()
      const w = Math.max(1, Math.round(rect.width))
      const h = Math.max(1, Math.round(rect.height))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      sizeRef.current = { w, h, dpr }
      const nextWidth = Math.round(w * dpr)
      const nextHeight = Math.round(h * dpr)
      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth
        canvas.height = nextHeight
      }
      drawRef.current()
    }

    const resizeObserver = new ResizeObserver(resizeCanvas)
    resizeObserver.observe(frame)

    const pump = (entry) => {
      const el = entry?.el
      if (!el || el.readyState < 2 || el.seeking) return
      const duration = Number.isFinite(entry.duration) && entry.duration > 0 ? entry.duration : FALLBACK_DURATION
      const target = Math.max(0, Math.min(entry.target, duration - 0.04))
      if (Math.abs(target - el.currentTime) > 0.012) {
        try {
          el.currentTime = target
        } catch {
          // A seek can be ignored while the browser is still decoding; the next update retries.
        }
      }
    }

    const pumpAll = () => {
      pump(media.crate)
      pump(media.slice)
      pump(media.jar)
    }

    // Later scenes are requested only when needed (or after the previous clip is ready).
    const loadState = { crate: false, slice: false, jar: false }
    const ensureLoaded = (name) => {
      if (disposed || loadState[name]) return
      loadState[name] = true
      const el = media[name].el
      if (el && el.readyState === 0) el.load()
    }

    const onSeeked = () => {
      if (disposed) return
      drawRef.current()
      pumpAll()
    }

    const onError = () => {
      if (disposed) return
      drawRef.current()
    }

    const sceneLoadHandlers = {
      crate: () => {
        if (disposed) return
        drawRef.current()
        pumpAll()
        ensureLoaded('slice')
      },
      slice: () => {
        if (disposed) return
        drawRef.current()
        pumpAll()
        ensureLoaded('jar')
      },
      jar: () => {
        if (disposed) return
        drawRef.current()
        pumpAll()
      },
    }

    Object.entries(media).forEach(([name, entry]) => {
      const el = entry.el
      if (!el) return
      entry.onLoadedMetadata = () => {
        if (Number.isFinite(el.duration) && el.duration > 0) entry.duration = el.duration
      }
      entry.onLoadedData = sceneLoadHandlers[name]
      el.addEventListener('seeked', onSeeked)
      el.addEventListener('loadeddata', entry.onLoadedData)
      el.addEventListener('loadedmetadata', entry.onLoadedMetadata)
      el.addEventListener('error', onError)
    })

    const panels = panelRefs.map((ref) => ref.current)
    const railSteps = railRefs.map((ref) => ref.current)
    const railFills = railFillRefs.map((ref) => ref.current)
    const meterBar = meterBarRef.current
    const percentEl = percentRef.current
    const fillStateEl = fillStateRef.current
    const sceneChip = sceneChipRef.current
    const hintEl = hintRef.current

    const renderProgress = (rawProgress) => {
      const p = clamp01(rawProgress)
      progressRef.current = p

      // Only one step description is visible at a time; step three arrives as the jar fills.
      const out1 = smoothstep(B1 - 0.014, B1 + 0.003, p)
      const in2 = smoothstep(B1 + 0.004, B1 + 0.034, p)
      const out2 = smoothstep(B2 - 0.014, B2 + 0.003, p)
      const in3 = smoothstep(B2 + 0.004, B2 + 0.056, p)

      const op1 = 1 - out1
      const op2 = in2 * (1 - out2)
      const op3 = in3

      if (panels[0]) {
        panels[0].style.opacity = op1.toFixed(3)
        panels[0].style.transform = `translate3d(0, ${(-20 * out1).toFixed(2)}px, 0)`
        panels[0].style.pointerEvents = p < B1 - 0.005 ? 'auto' : 'none'
      }
      if (panels[1]) {
        panels[1].style.opacity = op2.toFixed(3)
        panels[1].style.transform = `translate3d(0, ${(20 * (1 - in2) - 20 * out2).toFixed(2)}px, 0)`
        panels[1].style.pointerEvents = p > B1 + 0.015 && p < B2 - 0.005 ? 'auto' : 'none'
      }
      if (panels[2]) {
        panels[2].style.opacity = op3.toFixed(3)
        panels[2].style.transform = `translate3d(0, ${(22 * (1 - in3)).toFixed(2)}px, 0)`
        panels[2].style.pointerEvents = p > B2 + 0.055 ? 'auto' : 'none'
      }

      railSteps.forEach((stepEl, index) => {
        if (stepEl) stepEl.classList.toggle('is-active', p >= index * STEP && p < (index + 1) * STEP)
      })
      railFills.forEach((fillEl, index) => {
        if (fillEl) {
          const fill = clamp01((p - index * STEP) / STEP)
          fillEl.style.transform = `scaleX(${fill.toFixed(4)})`
        }
      })

      if (percentEl) percentEl.textContent = `${Math.round(p * 100)}%`
      if (meterBar) meterBar.style.transform = `scaleX(${p.toFixed(4)})`

      const nextState = fillStateFor(p)
      if (fillStateEl && fillStateEl.textContent !== nextState) fillStateEl.textContent = nextState

      const nextScene = sceneFor(p)
      if (sceneChip && sceneChip.textContent !== nextScene) sceneChip.textContent = nextScene

      const nextHint = hintFor(p)
      if (hintEl && hintEl.textContent !== nextHint) hintEl.textContent = nextHint

      const crateDuration = Number.isFinite(media.crate.duration) ? media.crate.duration : FALLBACK_DURATION
      const sliceDuration = Number.isFinite(media.slice.duration) ? media.slice.duration : FALLBACK_DURATION
      const jarDuration = Number.isFinite(media.jar.duration) ? media.jar.duration : FALLBACK_DURATION

      // Each clip owns one third of the scrub; the prep clips play end-to-end, the jar seals by ~70% of its step.
      media.crate.target = 0.03 + localInStep(p, 0) * (crateDuration - 0.08)
      media.slice.target = 0.03 + localInStep(p, 1) * (sliceDuration - 0.08)
      media.jar.target = Math.min(jarDuration - 0.1, 0.03 + localInStep(p, 2) * 2.32)

      // Load ahead for the next scene as the reader approaches it, even if an earlier clip is still loading.
      if (p > 0.06) ensureLoaded('crate')
      if (p > B1 - 0.08) ensureLoaded('slice')
      if (p > B2 - 0.1) ensureLoaded('jar')

      pumpAll()
      drawRef.current()
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          ensureLoaded('crate')
          loadObserver.disconnect()
        }
      },
      { rootMargin: '900px 0px' },
    )
    loadObserver.observe(section)

    let timeline
    const gsapContext = gsap.context(() => {
      const playhead = { value: 0 }
      timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: scroller,
          start: 'top top',
          end: 'bottom bottom',
          pin,
          pinSpacing: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: (self) => renderProgress(self.progress),
        },
      })
      timeline.to(playhead, {
        value: 1,
        duration: 1,
        ease: 'none',
        onUpdate: () => renderProgress(playhead.value),
      })
    }, section)

    resizeCanvas()
    renderProgress(timeline?.scrollTrigger?.progress ?? 0)

    return () => {
      disposed = true
      loadObserver.disconnect()
      resizeObserver.disconnect()
      Object.values(media).forEach((entry) => {
        if (entry.cache) {
          entry.cache.width = 0
          entry.cache.height = 0
        }
        const el = entry.el
        if (!el) return
        el.removeEventListener('seeked', onSeeked)
        if (entry.onLoadedData) el.removeEventListener('loadeddata', entry.onLoadedData)
        el.removeEventListener('error', onError)
        if (entry.onLoadedMetadata) el.removeEventListener('loadedmetadata', entry.onLoadedMetadata)
      })
      Object.values(posters).forEach((image) => {
        image.onload = null
      })
      gsapContext.revert()
      if (timeline) timeline.kill()
      ctxRef.current = null
      mediaRef.current = {}
      postersRef.current = {}
      drawRef.current = () => {}
    }
  }, [reduced, panelRefs, railRefs, railFillRefs])

  if (reduced) return <StaticCraft />

  return (
    <section id="heritage" ref={sectionRef} className="ac-section" aria-labelledby="ac-title">
      <div ref={scrollerRef} className="ac-scroller">
        <div ref={pinRef} className="ac-pin">
          <div className="ac-inner">
            <div className="ac-copy">
              <p className="ac-kicker">
                <span className="ac-kicker-index">02</span>
                <span className="ac-kicker-rule" aria-hidden="true" />
                <span>Ammachi&apos;s Recipe · The Craft</span>
              </p>
              <h2 id="ac-title" className="ac-title">
                From crate to jar, <em>the slow way.</em>
              </h2>

              <div className="ac-panels">
                {STEPS.map((step, index) => (
                  <div
                    key={step.id}
                    ref={panelRefs[index]}
                    className={`ac-panel ac-panel-${index + 1} ${index === 0 ? 'is-initial' : ''}`}
                  >
                    <StepCopy step={step} index={index} />
                  </div>
                ))}
              </div>

              <div className="ac-rail" aria-hidden="true">
                {RAIL_STEPS.map((step, index) => (
                  <div
                    key={step.id}
                    ref={railRefs[index]}
                    className={`ac-rail-step ${index === 0 ? 'is-active' : ''}`}
                  >
                    <span className="ac-rail-top">
                      <span className="ac-rail-num">{step.num}</span>
                      <span>{step.label}</span>
                    </span>
                    <span className="ac-rail-line">
                      <i ref={railFillRefs[index]} />
                    </span>
                  </div>
                ))}
              </div>

              <div className="ac-foot">
                <span className="ac-foot-hint">
                  <span className="ac-foot-dot" aria-hidden="true" />
                  <span ref={hintRef}>Scroll — the crate reveals the mangoes</span>
                </span>
                <a href="#collection" className="ac-skip">
                  All products
                  <ArrowDownRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="ac-visual">
              <div ref={frameRef} className="ac-frame">
                <div className="ac-sources" aria-hidden="true">
                  <video
                    ref={crateVideoRef}
                    src="/ammachi/crate-mangoes.mp4"
                    poster={SCENE_POSTERS.crate}
                    muted
                    playsInline
                    preload="none"
                    tabIndex={-1}
                  />
                  <video
                    ref={sliceVideoRef}
                    src="/ammachi/slice-spices.mp4"
                    poster={SCENE_POSTERS.slice}
                    muted
                    playsInline
                    preload="none"
                    tabIndex={-1}
                  />
                  <video
                    ref={jarVideoRef}
                    src="/ammachi/jar-fill-lid.mp4"
                    poster={SCENE_POSTERS.jar}
                    muted
                    playsInline
                    preload="none"
                    tabIndex={-1}
                  />
                </div>

                <canvas
                  ref={canvasRef}
                  className="ac-canvas"
                  role="img"
                  aria-label="Ammachi's Recipe Sweet and Spicy Mango Pickle being made in three steps: mangoes in a wooden crate, hand-cut mango tossed with spices, and the spiced mango filling a jar before its brass lid is sealed."
                />

                <div className="ac-frame-top" aria-hidden="true">
                  <span className="ac-frame-dot" />
                  <span>In Ammachi&apos;s kitchen</span>
                  <span className="ac-frame-top-extra">· Small batch</span>
                </div>

                <div className="ac-scene-chip" ref={sceneChipRef} aria-hidden="true">
                  A crate of mangoes arrives from the orchard
                </div>
              </div>

              <div className="ac-meter" aria-hidden="true">
                <div className="ac-meter-head">
                  <span className="ac-meter-title">
                    <CookingPot size={13} aria-hidden="true" />
                    The making
                  </span>
                  <span className="ac-meter-value">
                    <b ref={percentRef}>0%</b> · <span ref={fillStateRef}>Mangoes in the crate</span>
                  </span>
                </div>
                <div className="ac-meter-track">
                  <span className="ac-meter-bar" ref={meterBarRef} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
