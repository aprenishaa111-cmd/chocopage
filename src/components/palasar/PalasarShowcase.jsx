import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { SHOWCASE_FLAVOURS } from '../../data/showcase'
import { useCart } from '../../hooks/useCart'
import FloatingIngredients from './FloatingIngredients'
import LiquidWave from './LiquidWave'
import PickYourFlavour from './PickYourFlavour'
import CartDrawer from './CartDrawer'

const EASE = [0.22, 1, 0.36, 1]
const pad = (value) => String(value).padStart(2, '0')

const easeInOutCubic = (value) => (value < 0.5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2)

function relativePosition(index, active, count) {
  let rel = index - active
  if (rel > count / 2) rel -= count
  if (rel < -count / 2) rel += count
  return rel
}

export default function PalasarShowcase({ lenisRef }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeRef = useRef(0)
  const [pulse, setPulse] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [cartOpen, setCartOpen] = useState(false)

  const rootRef = useRef(null)
  const scrollerRef = useRef(null)
  const stageRef = useRef(null)
  const triggerRef = useRef(null)
  const handoffImgRef = useRef(null)
  const handoffActiveRef = useRef(false)

  const { items, count, subtotal, addItem, updateQty, removeItem } = useCart()
  const active = SHOWCASE_FLAVOURS[activeIndex] || SHOWCASE_FLAVOURS[0]
  const total = SHOWCASE_FLAVOURS.length

  const updateActive = useCallback((nextIndex) => {
    const totalCount = SHOWCASE_FLAVOURS.length
    if (!totalCount) return
    const normalized = ((nextIndex % totalCount) + totalCount) % totalCount
    if (activeRef.current === normalized) return
    activeRef.current = normalized
    setActiveIndex(normalized)
    setPulse((value) => value + 1)
  }, [])

  const setHandoffActive = useCallback((isActive) => {
    handoffActiveRef.current = isActive
    const root = rootRef.current
    if (root) root.classList.toggle('is-handoff', isActive)
  }, [])

  // 3D handoff: as the pinned showcase unpins, the active bottle arcs from the
  // stage into its matching arched card image slot (and reverses on scroll up).
  const applyHandoff = useCallback(
    (rawProgress) => {
      const fly = handoffImgRef.current
      const stage = stageRef.current
      if (!fly || !stage) return

      const progress = Math.min(1, Math.max(0, rawProgress))
      const flavour = SHOWCASE_FLAVOURS[activeRef.current] || SHOWCASE_FLAVOURS[0]
      const source = stage.querySelector('.ph-bottle-item[data-rel="0"] .ph-bottle-img')
      const target = flavour
        ? document.querySelector(`[data-handoff-target="${flavour.id}"]`)
        : null

      if (!flavour || !source || !target || progress <= 0.0005 || progress >= 0.9995) {
        setHandoffActive(false)
        gsap.set(fly, { autoAlpha: 0 })
        return
      }

      const stageRect = stage.getBoundingClientRect()
      const sourceRect = source.getBoundingClientRect()
      const targetRect = target.getBoundingClientRect()
      const sourceHeight = sourceRect.height
      const sourceWidth = sourceRect.width
      if (!sourceHeight || !sourceWidth || !targetRect.height) {
        setHandoffActive(false)
        gsap.set(fly, { autoAlpha: 0 })
        return
      }

      // CSS hides the real active bottle and its card image while the clone is
      // in flight, so it always tracks React's latest active flavour.
      setHandoffActive(true)
      const viewportW = window.innerWidth
      const viewportH = window.innerHeight

      // The source bottle's viewport pose when the stage sits at the top of the
      // viewport. Subtract the current stage offset so scrolling the unpinned
      // stage away doesn't drag the source coordinates upwards.
      const startX = sourceRect.left - stageRect.left + sourceWidth / 2
      const startY = sourceRect.top - stageRect.top + sourceHeight / 2
      const endX = targetRect.left + targetRect.width / 2
      const endY = targetRect.top + targetRect.height / 2

      const t = progress
      const e = easeInOutCubic(t)
      const inv = 1 - e

      // Quadratic arc: lifts and sweeps right before settling into the rate slot.
      const arcX = Math.min(viewportW * 0.09, 150)
      const arcLift = Math.min(viewportH * 0.13, 118)
      const controlX = (startX + endX) / 2 + arcX
      const controlY = Math.min(startY, endY) - arcLift
      const centerX = inv * inv * startX + 2 * inv * e * controlX + e * e * endX
      const centerY = inv * inv * startY + 2 * inv * e * controlY + e * e * endY

      const settleScale = targetRect.height / sourceHeight
      const scale = (1 + (settleScale - 1) * e) * (1 + Math.sin(Math.PI * t) * 0.055)
      const rotationZ = Math.sin(Math.PI * t) * -5.5
      const rotationY = Math.sin(Math.PI * t) * 16
      const rotationX = Math.sin(Math.PI * t) * 7

      const heightValue = `${sourceHeight}px`
      if (fly.style.height !== heightValue) fly.style.height = heightValue

      gsap.set(fly, {
        autoAlpha: 1,
        x: centerX - sourceWidth / 2,
        y: centerY - sourceHeight / 2,
        scale,
        rotationX,
        rotationY,
        rotationZ,
        transformOrigin: '50% 50%',
        force3D: true,
      })
    },
    [setHandoffActive],
  )

  // Respect changes to the OS reduced-motion preference while the page is open.
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event) => setReducedMotion(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  // Pinned, scroll-driven showcase: one scroll step per flavour.
  useEffect(() => {
    if (reducedMotion) {
      triggerRef.current = null
      return undefined
    }
    const scroller = scrollerRef.current
    const stage = stageRef.current
    if (!scroller || !stage) return undefined

    const ctx = gsap.context(() => {
      const flavourCount = SHOWCASE_FLAVOURS.length
      if (flavourCount <= 1) return
      const trigger = ScrollTrigger.create({
        trigger: scroller,
        start: 'top top',
        end: () => `+=${window.innerHeight * (flavourCount - 1)}`,
        pin: stage,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const index = Math.min(
            flavourCount - 1,
            Math.max(0, Math.floor(self.progress * flavourCount)),
          )
          updateActive(index)
        },
      })
      triggerRef.current = trigger
      ScrollTrigger.refresh()
    }, scroller)

    return () => {
      triggerRef.current = null
      ctx.revert()
    }
  }, [reducedMotion, updateActive])

  // Scroll-progress driven 3D bottle handoff from the unpinning stage into the
  // matching card's image slot. Uses the natural scroller bottom -> pick top
  // travel so there is no extra spacer or blank gap between the two sections.
  useEffect(() => {
    if (reducedMotion) {
      setHandoffActive(false)
      const fly = handoffImgRef.current
      if (fly) gsap.set(fly, { autoAlpha: 0 })
      return undefined
    }
    const scroller = scrollerRef.current
    const fly = handoffImgRef.current
    if (!scroller) return undefined

    const ctx = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: scroller,
        start: 'bottom bottom',
        end: 'bottom top',
        invalidateOnRefresh: true,
        onUpdate: (self) => applyHandoff(self.progress),
        onEnter: (self) => applyHandoff(self.progress),
        onLeave: () => applyHandoff(1),
        onEnterBack: (self) => applyHandoff(self.progress),
        onLeaveBack: () => applyHandoff(0),
      })
      ScrollTrigger.refresh()
      applyHandoff(trigger.progress)
    }, scroller)

    return () => {
      setHandoffActive(false)
      ctx.revert()
      if (fly) gsap.set(fly, { autoAlpha: 0 })
    }
  }, [reducedMotion, applyHandoff, setHandoffActive])

  // Subtle pointer parallax for ingredients, smoothed with a rAF lerp.
  useEffect(() => {
    if (reducedMotion) return undefined
    const stage = stageRef.current
    if (!stage) return undefined

    let raf = 0
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    const tick = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08
      stage.style.setProperty('--mx', currentX.toFixed(3))
      stage.style.setProperty('--my', currentY.toFixed(3))
      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        raf = window.requestAnimationFrame(tick)
      } else {
        raf = 0
      }
    }

    const onMove = (event) => {
      const rect = stage.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2
      if (!raf) raf = window.requestAnimationFrame(tick)
    }

    stage.addEventListener('pointermove', onMove)
    return () => {
      stage.removeEventListener('pointermove', onMove)
      if (raf) window.cancelAnimationFrame(raf)
      stage.style.removeProperty('--mx')
      stage.style.removeProperty('--my')
    }
  }, [reducedMotion])

  const goToFlavour = useCallback(
    (nextIndex) => {
      const flavourCount = SHOWCASE_FLAVOURS.length
      if (!flavourCount) return
      const normalized = ((nextIndex % flavourCount) + flavourCount) % flavourCount
      const trigger = triggerRef.current

      if (reducedMotion || !trigger) {
        updateActive(normalized)
        return
      }

      const targetProgress = (normalized + 0.5) / flavourCount
      const targetY = trigger.start + (trigger.end - trigger.start) * targetProgress
      const lenis = lenisRef?.current
      if (lenis) {
        lenis.scrollTo(targetY, { duration: 1.05 })
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' })
      }
    },
    [lenisRef, reducedMotion, updateActive],
  )

  const handlePrev = () => goToFlavour(activeRef.current - 1)
  const handleNext = () => goToFlavour(activeRef.current + 1)

  const handleSelectFlavour = useCallback(
    (id) => {
      if (handoffActiveRef.current) return
      const index = SHOWCASE_FLAVOURS.findIndex((item) => item.id === id)
      if (index >= 0) updateActive(index)
    },
    [updateActive],
  )

  const handleAddToCart = useCallback(
    (flavour) => {
      if (!flavour.product) return
      addItem({ ...flavour.product, image: flavour.bottle })
      setCartOpen(true)
    },
    [addItem],
  )

  const closeCart = useCallback(() => setCartOpen(false), [])

  if (!active) return null

  return (
    <div
      ref={rootRef}
      id="top"
      className={`palasar-showcase ${reducedMotion ? 'is-reduced' : ''}`}
      style={{
        '--ph-accent': active.accent,
        '--ph-bg': active.background,
        '--ph-ink': active.ink,
      }}
    >
      <div id="palasar" ref={scrollerRef} className="ph-scroller">
        <section
          ref={stageRef}
          className="ph-stage"
          aria-label="Palasar by Choco Gaarden fruit syrup showcase"
        >
          <div className="ph-mood" aria-hidden="true">
            <AnimatePresence initial={false}>
              {reducedMotion ? (
                <motion.img
                  key={active.id}
                  src={active.poster}
                  alt=""
                  className="ph-mood-media"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                />
              ) : (
                <motion.video
                  key={active.id}
                  src={active.video}
                  poster={active.poster}
                  className="ph-mood-media"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, ease: EASE }}
                />
              )}
            </AnimatePresence>
            <div className="ph-mood-tint" />
          </div>

          <FloatingIngredients active={active} reducedMotion={reducedMotion} />

          <div className="ph-wave" aria-hidden="true">
            <LiquidWave
              accent={active.accent}
              background={active.background}
              pulse={pulse}
              reducedMotion={reducedMotion}
            />
          </div>

          <div className="ph-inner container-wide">
            <div className="ph-copy">
              <div className="ph-copy-head">
                <p className="ph-tag">
                  <span className="ph-brandmark">palasar.</span>
                  <span>by Choco Gaarden</span>
                </p>
                <span className="ph-count" aria-label={`Flavour ${activeIndex + 1} of ${total}`}>
                  {pad(activeIndex + 1)} <span>/ {pad(total)}</span>
                </span>
              </div>

              <div className="ph-copy-main-wrap" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    className="ph-copy-main"
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.42,
                      ease: EASE,
                    }}
                  >
                    <h1 className="ph-title">{active.name}</h1>
                    <p className="ph-desc">{active.shortText}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="ph-actions">
                <a
                  href={active.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ph-order"
                >
                  Order now
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <div className="ph-controls" role="group" aria-label="Switch flavour">
                  <button type="button" className="ph-ctrl" onClick={handlePrev}>
                    <ArrowLeft size={15} aria-hidden="true" />
                    Prev
                  </button>
                  <button
                    type="button"
                    className="ph-ctrl ph-ctrl-next"
                    onClick={handleNext}
                  >
                    Next
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="ph-steps" aria-hidden="true">
                {SHOWCASE_FLAVOURS.map((flavour, index) => (
                  <span
                    key={flavour.id}
                    className={index === activeIndex ? 'is-active' : ''}
                  />
                ))}
              </div>
              <p className="ph-hint">
                {reducedMotion
                  ? 'Use Prev and Next to explore the flavours.'
                  : 'Scroll or tap Next to switch flavour.'}
              </p>
            </div>

            <div className="ph-bottle-stage" aria-live="off">
              <div className="ph-bottle-halo" aria-hidden="true" />
              {SHOWCASE_FLAVOURS.map((flavour, index) => {
                const rel = relativePosition(index, activeIndex, total)
                const isActive = rel === 0
                return (
                  <div
                    key={flavour.id}
                    className="ph-bottle-item"
                    data-rel={rel}
                    aria-hidden={isActive ? undefined : 'true'}
                  >
                    <img
                      src={flavour.bottle}
                      alt={isActive ? `${flavour.name} Palasar syrup bottle` : ''}
                      width="412"
                      height="1333"
                      draggable="false"
                      className="ph-bottle-img"
                    />
                  </div>
                )
              })}
            </div>
          </div>

          <div className="ph-grain" aria-hidden="true" />
        </section>
      </div>

      <PickYourFlavour
        activeId={active.id}
        onSelectFlavour={handleSelectFlavour}
        onAddToCart={handleAddToCart}
        onBuyNow={handleAddToCart}
        cartCount={count}
        onOpenCart={() => setCartOpen(true)}
        reducedMotion={reducedMotion}
      />

      <div className="ph-handoff" aria-hidden="true">
        <img
          ref={handoffImgRef}
          className="ph-handoff-img"
          src={active.bottle}
          alt=""
          draggable="false"
        />
      </div>

      <CartDrawer
        open={cartOpen}
        onClose={closeCart}
        items={items}
        subtotal={subtotal}
        onUpdateQty={updateQty}
        onRemove={removeItem}
      />
    </div>
  )
}
