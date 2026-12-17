import { ArrowUp, ArrowUpRight, Heart, MapPin } from 'lucide-react'
import { BRAND, NAV_LINKS } from '../../data/site'
import { FacebookIcon, InstagramIcon } from '../ui/BrandIcons'

const RANGE_LINKS = [
  { id: 'syrups', label: 'Syrups' },
  { id: 'jellies', label: 'Jellies' },
  { id: 'thokku', label: 'Thokku' },
  { id: 'pickles', label: 'Pickles' },
  { id: 'podi', label: 'Podi' },
  { id: 'mixes', label: 'Ready Mixes' },
]

const YEAR = new Date().getFullYear()

export default function Footer({ onExplore }) {
  return (
    <footer className="site-footer" id="contact" aria-label="Footer">
      <div className="container-wide">
        <div className="footer-cta">
          <div>
            <p className="kicker kicker-light">
              <span className="kicker-index">✦</span>
              Taste the Tradition
            </p>
            <h2>
              Bring home a touch of <em>tradition.</em>
            </h2>
            <p className="footer-cta-note">
              Homemade in small batches. Freshly packed with love in Coimbatore — explore the full range or send us a DM
              to order.
            </p>
          </div>
          <div className="footer-cta-actions">
            <a href={BRAND.website} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              Shop on chocogaarden.com
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
              <InstagramIcon size={15} />
              DM to Order
            </a>
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <img
              className="footer-mark"
              src="/images/brand/chocogaarden-mark.png"
              alt="ChocoGaarden emblem"
              width="256"
              height="256"
              loading="lazy"
              decoding="async"
            />
            <p className="footer-tagline">Tradition with a Touch of Love.</p>
            <p className="footer-about">
              Two houses, one kitchen: <strong>Palasar</strong> fruit syrups &amp; jellies, and <strong>Ammachi&apos;s Recipe</strong>{' '}
              pickles, thokku, podi &amp; traditional South Indian mixes.
            </p>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul className="footer-list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>The Range</h4>
            <ul className="footer-list">
              {RANGE_LINKS.map((item) => (
                <li key={item.id}>
                  <button type="button" className="footer-link" onClick={() => onExplore(item.id)}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Follow</h4>
            <ul className="footer-list">
              <li>
                <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="footer-link">
                  <InstagramIcon size={14} />
                  Instagram
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={BRAND.facebook} target="_blank" rel="noopener noreferrer" className="footer-link">
                  <FacebookIcon size={14} />
                  Facebook
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={BRAND.website} target="_blank" rel="noopener noreferrer" className="footer-link">
                  chocogaarden.com
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Visit</h4>
            <address className="footer-address">
              <strong>ChocoGaarden</strong>
              {BRAND.address.line1}
              <br />
              {BRAND.address.line2}
              <br />
              {BRAND.address.line3}
            </address>
            <a href={BRAND.maps} target="_blank" rel="noopener noreferrer" className="footer-map-link">
              <MapPin size={13} aria-hidden="true" />
              Get directions
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {YEAR} ChocoGaarden. All rights reserved.</span>
          <span className="footer-bottom-love">
            Made with <Heart size={13} fill="currentColor" aria-hidden="true" /> in Coimbatore, Tamil Nadu
          </span>
          <a href="#top" className="to-top" aria-label="Back to top">
            Back to top
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
