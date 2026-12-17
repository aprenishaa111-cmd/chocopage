import { Fragment, useMemo, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { CATEGORIES, products } from '../../data/products'
import { BRAND } from '../../data/site'
import { useSectionAnimations } from '../../hooks/useSectionAnimations'

const EASE = [0.22, 1, 0.36, 1]

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.032 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

function ProductCard({ product }) {
  const isPalasar = product.collection === 'palasar'
  const house = isPalasar ? 'Palasar' : "Ammachi's Recipe"

  return (
    <motion.article
      className={`product-card ${product.available ? '' : 'is-soldout'}`}
      variants={cardVariants}
      role="listitem"
    >
      <a
        className="product-link"
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${product.name} by ${house} — view on chocogaarden.com`}
      >
        <div className="product-media">
          {product.image ? (
            <img
              src={product.image}
              alt={`${product.name} — ${house} by ChocoGaarden`}
              width="640"
              height="640"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="product-placeholder">
              <span className="placeholder-mark" aria-hidden="true">
                CG
              </span>
              <strong>{product.name}</strong>
              <span>Photo coming soon · DM to order</span>
            </div>
          )}
          <span className={`product-house ${isPalasar ? 'is-palasar' : 'is-ammachis'}`}>{house}</span>
          {!product.available && <span className="product-status">Sold out</span>}
          <span className="product-cta" aria-hidden="true">
            <span>View on ChocoGaarden</span>
            <ArrowUpRight size={15} />
          </span>
          <span className="product-touch-arrow" aria-hidden="true">
            <ArrowUpRight size={15} />
          </span>
        </div>

        <div className="product-info">
          <p className="product-cat">
            {house} · {product.categoryLabel}
          </p>
          <h3>{product.name}</h3>
          <div className="product-meta">
            <span className="product-price">₹{product.price}</span>
            {product.sizes.length > 0 && <span className="product-size">{product.sizes.join(' / ')}</span>}
          </div>
        </div>
      </a>
    </motion.article>
  )
}

export default function Collection({ active, onChange }) {
  const ref = useRef(null)
  useSectionAnimations(ref)

  const current = CATEGORIES.find((category) => category.id === active) || CATEGORIES[0]
  const filtered = useMemo(
    () => (active === 'all' ? products : products.filter((product) => product.category === active)),
    [active],
  )
  const counts = useMemo(() => {
    const map = { all: products.length }
    products.forEach((product) => {
      map[product.category] = (map[product.category] || 0) + 1
    })
    return map
  }, [])

  return (
    <section id="collection" ref={ref} className="collection-section" aria-labelledby="collection-title">
      <div className="container-wide">
        <header className="collection-head">
          <div>
            <p className="kicker" data-reveal>
              <span className="kicker-index">04</span>
              <span className="kicker-rule" aria-hidden="true" />
              The Collection
            </p>
            <h2 className="section-title" id="collection-title" data-reveal data-reveal-delay="0.08">
              From our garden
              <br />
              <em>to your table.</em>
            </h2>
          </div>
          <p className="section-lead" data-reveal data-reveal-delay="0.14">
            Every syrup, jelly, pickle, thokku, podi and mix we make — explore the full ChocoGaarden range by category.
          </p>
        </header>

        <div className="filter-wrap" data-reveal>
          <div className="filter-bar" role="group" aria-label="Filter products by category">
            {CATEGORIES.map((category) => {
              const selected = category.id === active
              return (
                <Fragment key={category.id}>
                  {category.id === 'thokku' && <span className="filter-divider" aria-hidden="true" />}
                  <button
                    type="button"
                    className="filter-chip"
                    aria-pressed={selected}
                    onClick={() => onChange(category.id)}
                  >
                    {selected && (
                      <motion.span
                        layoutId="collection-filter-pill"
                        className="filter-chip-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>{category.label}</span>
                    <span className="count" style={{ position: 'relative', zIndex: 1 }}>
                      {counts[category.id] || 0}
                    </span>
                  </button>
                </Fragment>
              )
            })}
          </div>
        </div>

        <div className="collection-meta">
          <span aria-live="polite">
            Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? 'product' : 'products'}
            {active === 'all' ? ' across both houses' : ` · ${current.label}`}
          </span>
          <span>Prices in INR</span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            className="product-grid"
            role="list"
            variants={gridVariants}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.16, ease: 'easeOut' } }}
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="collection-foot">
          <p>
            Prices and availability are shown as listed on chocogaarden.com at the time of publishing. Product names,
            photographs and recipes belong to ChocoGaarden.
          </p>
          <a href={BRAND.collectionsAll} target="_blank" rel="noopener noreferrer" className="text-link">
            View the full store
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
