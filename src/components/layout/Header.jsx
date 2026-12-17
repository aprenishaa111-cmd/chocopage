import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { BRAND, NAV_LINKS } from '../../data/site'
import { FacebookIcon, InstagramIcon } from '../ui/BrandIcons'
import Wordmark from '../ui/Wordmark'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  const headerClass = [
    'site-header',
    menuOpen ? 'menu-open' : scrolled ? 'is-scrolled' : 'is-top',
  ].join(' ')

  return (
    <>
      <header className={headerClass}>
        <div className="container-wide header-inner">
          <a href="#top" className="brand" aria-label="ChocoGaarden — back to top" onClick={closeMenu}>
            <Wordmark />
            <span className="brand-dot" aria-hidden="true" />
          </a>

          <nav className="nav-desktop" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-right">
            <a href="#collection" className="header-cta header-desktop-cta">
              Explore Collection
              <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="menu-btn"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
        {!menuOpen && (
          <motion.div className="header-progress" style={{ scaleX }} aria-hidden="true" />
        )}
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <nav className="mobile-nav" aria-label="Mobile">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="mobile-nav-link"
                  onClick={closeMenu}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + index * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="m-index">0{index + 1}</span>
                  <span>
                    {link.title}
                    {link.label === "Ammachi's Recipe" ? <em> Recipe</em> : null}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              className="mobile-menu-foot"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.55, ease: 'easeOut' }}
            >
              <div>
                <p className="mobile-menu-note">
                  {BRAND.tagline} Fruit syrups, jellies, pickles, thokku, podi &amp; mixes — homemade in small batches in
                  Coimbatore.
                </p>
                <a
                  href="#collection"
                  className="btn btn-gold"
                  style={{ marginTop: '1.1rem' }}
                  onClick={closeMenu}
                >
                  Explore the Collection
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
              <div className="mobile-menu-socials">
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                  aria-label="ChocoGaarden on Instagram"
                >
                  <InstagramIcon size={15} />
                  Instagram
                </a>
                <a
                  href={BRAND.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                  aria-label="ChocoGaarden on Facebook"
                >
                  <FacebookIcon size={15} />
                  Facebook
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
