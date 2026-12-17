import { useEffect } from 'react'
import { gsap } from '../lib/gsap'

/**
 * Wires up scroll-triggered reveals ([data-reveal]) and scrubbed parallax
 * ([data-parallax]) inside a section. Everything stays visible when motion is
 * reduced or JavaScript-driven animation is unavailable.
 */
export function useSectionAnimations(ref) {
  useEffect(() => {
    const root = ref.current
    if (!root) return undefined

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return undefined

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]', root).forEach((el) => {
        const delay = Number.parseFloat(el.dataset.revealDelay || '0')
        gsap.fromTo(
          el,
          { y: 46, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            delay,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        )
      })

      gsap.utils.toArray('[data-parallax]', root).forEach((el) => {
        const amount = Number.parseFloat(el.dataset.parallax || '7')
        const scope = el.closest('[data-parallax-scope]') || root
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: 'none',
            scrollTrigger: {
              trigger: scope,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })
    }, root)

    return () => ctx.revert()
  }, [ref])
}
