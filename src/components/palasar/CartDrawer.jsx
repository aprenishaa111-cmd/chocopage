import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { BRAND } from '../../data/site'

const EASE = [0.22, 1, 0.36, 1]

export default function CartDrawer({ open, onClose, items, subtotal, onUpdateQty, onRemove }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const hasMissingPrice = items.some((item) => typeof item.price !== 'number')
  const singleUrl = items.length === 1 ? items[0].url : ''
  const checkoutUrl = singleUrl || BRAND.collectionsAll

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cg-cart-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button type="button" className="cg-cart-backdrop" onClick={onClose} aria-label="Close cart" />
          <motion.aside
            className="cg-cart-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Your cart"
            data-lenis-prevent
            initial={{ x: '102%' }}
            animate={{ x: 0 }}
            exit={{ x: '102%' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <header className="cg-cart-head">
              <div>
                <p className="cg-cart-kicker">Palasar · Choco Gaarden</p>
                <h2>
                  Your cart <span>{items.reduce((sum, item) => sum + item.qty, 0)}</span>
                </h2>
              </div>
              <button type="button" className="cg-cart-close" onClick={onClose} aria-label="Close cart">
                <X size={18} aria-hidden="true" />
              </button>
            </header>

            <div className="cg-cart-body">
              {items.length === 0 ? (
                <div className="cg-cart-empty">
                  <ShoppingBag size={24} aria-hidden="true" />
                  <p>Your cart is empty. Add a Palasar syrup below to get started.</p>
                  <button type="button" className="cg-cart-continue" onClick={onClose}>
                    Pick a flavour
                  </button>
                </div>
              ) : (
                <ul className="cg-cart-list">
                  {items.map((item) => (
                    <li key={item.id} className="cg-cart-item">
                      <div className="cg-cart-thumb">
                        {item.image ? <img src={item.image} alt="" width="64" height="120" /> : <span>P</span>}
                      </div>
                      <div className="cg-cart-info">
                        <strong>{item.name}</strong>
                        <span>{typeof item.price === 'number' ? `Rs. ${item.price}` : 'Price on request'}</span>
                        <div className="cg-cart-qty">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <Minus size={12} aria-hidden="true" />
                          </button>
                          <span aria-label={`Quantity ${item.qty}`}>{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus size={12} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            className="cg-cart-remove"
                            onClick={() => onRemove(item.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <footer className="cg-cart-foot">
              <div className="cg-cart-total">
                <span>Subtotal</span>
                <strong>{hasMissingPrice ? `From Rs. ${subtotal}` : `Rs. ${subtotal}`}</strong>
              </div>
              {hasMissingPrice && <p className="cg-cart-note">Some items are priced on request.</p>}
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cg-cart-checkout"
              >
                Continue on chocogaarden.com
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <p className="cg-cart-fineprint">
                Prices follow the live ChocoGaarden catalogue. Checkout is completed on the official store.
              </p>
            </footer>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
