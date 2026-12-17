import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import PalasarShowcase from './components/palasar/PalasarShowcase'
import Ammachis from './components/sections/Ammachis'
import AmmachiCraft from './components/sections/AmmachiCraft'
import Collection from './components/sections/Collection'
import FlavorMarquee from './components/ui/FlavorMarquee'
import { gsap, ScrollTrigger } from './lib/gsap'

export default function App() {
  const [category, setCategory] = useState('all')
  const lenisRef = useRef(null)

  const exploreCategory = useCallback((id) => {
    setCategory(id)
    window.requestAnimationFrame(() => {
      const section = document.getElementById('collection')
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [])

  // Smooth scrolling with Lenis, driven by GSAP's ticker so ScrollTrigger stays in sync.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return undefined

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      autoRaf: false,
      anchors: true,
    })
    lenisRef.current = lenis

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Keep ScrollTrigger measurements accurate once fonts, images and layout settle.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    const timer = window.setTimeout(refresh, 600)
    window.addEventListener('load', refresh)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('load', refresh)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <Header />
        <main>
          <PalasarShowcase lenisRef={lenisRef} />
          <FlavorMarquee />
          <Ammachis onExplore={exploreCategory} />
          <AmmachiCraft />
          <Collection active={category} onChange={setCategory} />
        </main>
        <Footer onExplore={exploreCategory} />
      </div>
    </MotionConfig>
  )
}
