import { useEffect, useRef } from 'react'
import { ShoppingBag } from 'lucide-react'
import { gsap } from '../../lib/gsap'
import { SHOWCASE_FLAVOURS } from '../../data/showcase'

const EASE = 'power3.out'

export default function PickYourFlavour({
  activeId,
  onSelectFlavour,
  onAddToCart,
  onBuyNow,
  cartCount,
  onOpenCart,
  reducedMotion,
}) {
  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  // On narrower screens the cards become a horizontal snap row. Keep the
  // active flavour card in view so the handoff bottle always lands on-screen.
  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return undefined

    const align = () => {
      if (grid.scrollWidth <= grid.clientWidth + 1) return
      const card = grid.querySelector(`[data-card-id="${activeId}"]`)
      if (!card) return
      const gridRect = grid.getBoundingClientRect()
      const cardRect = card.getBoundingClientRect()
      const cardStart = cardRect.left - gridRect.left + grid.scrollLeft
      const centered = cardStart - (grid.clientWidth - cardRect.width) / 2
      const max = grid.scrollWidth - grid.clientWidth
      grid.scrollLeft = Math.max(0, Math.min(max, centered))
    }

    align()
    window.addEventListener('resize', align)
    return () => window.removeEventListener('resize', align)
  }, [activeId])

  useEffect(() => {
    if (reducedMotion) return undefined
    const root = sectionRef.current
    if (!root) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pf-card',
        { y: 72, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: EASE,
          stagger: 0.14,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            once: true,
          },
        },
      )
    }, root)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section id="flavours" ref={sectionRef} className="pf-section" aria-labelledby="pf-title">
      <div className="container-wide">
        <header className="pf-head">
          <div>
            <p className="pf-kicker">
              <span>Palasar</span> · by Choco Gaarden
            </p>
            <h2 id="pf-title" className="pf-title">
              Pick your <em>flavour.</em>
            </h2>
          </div>
          <div className="pf-head-side">
            <p className="pf-lead">
              Four small-batch fruit syrups, crafted for coolers, mocktails and desserts. Choose a bottle or add your
              favourites to the cart.
            </p>
            <button
              type="button"
              className="pf-cart-btn"
              onClick={onOpenCart}
              aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            >
              <ShoppingBag size={16} aria-hidden="true" />
              Cart
              <span>{cartCount}</span>
            </button>
          </div>
        </header>

        <div ref={gridRef} className="pf-grid">
          {SHOWCASE_FLAVOURS.map((flavour, index) => {
            const selected = flavour.id === activeId
            return (
              <article
                key={flavour.id}
                className={`pf-card ${selected ? 'is-active' : ''}`}
                data-card-id={flavour.id}
                style={{ '--card-accent': flavour.accent, '--card-bg': flavour.background }}
              >
                <button
                  type="button"
                  className="pf-card-media"
                  onClick={() => onSelectFlavour(flavour.id)}
                  aria-label={`Highlight ${flavour.name} in the showcase`}
                  aria-pressed={selected}
                >
                  <span className="pf-card-num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <img
                    src={flavour.bottle}
                    alt={`${flavour.name} Palasar syrup bottle`}
                    width="412"
                    height="1333"
                    loading="lazy"
                    decoding="async"
                    data-handoff-target={flavour.id}
                  />
                  {selected && <span className="pf-card-active-tag">In showcase</span>}
                </button>

                <div className="pf-card-body">
                  <div className="pf-card-title-row">
                    <h3>{flavour.name}</h3>
                    <span className="pf-price">{flavour.priceLabel}</span>
                  </div>
                  <p className="pf-card-text">{flavour.shortText}</p>
                  <p className="pf-card-meta">
                    {flavour.sizesLabel}
                    {flavour.available === false ? ' · Sold out' : ''}
                  </p>
                  <div className="pf-card-actions">
                    <button
                      type="button"
                      className="pf-btn pf-btn-ghost"
                      onClick={() => onAddToCart(flavour)}
                    >
                      Add to cart
                    </button>
                    <button
                      type="button"
                      className="pf-btn pf-btn-solid"
                      onClick={() => onBuyNow(flavour)}
                    >
                      Buy now
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
