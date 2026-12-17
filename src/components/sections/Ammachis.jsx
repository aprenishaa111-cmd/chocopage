import { useRef } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useSectionAnimations } from '../../hooks/useSectionAnimations'

export default function Ammachis({ onExplore }) {
  const ref = useRef(null)
  useSectionAnimations(ref)

  return (
    <section id="ammachis" ref={ref} className="ammachis-section" data-parallax-scope aria-labelledby="ammachis-title">
      <div className="ammachis-banner" data-parallax-scope>
        <div className="ammachis-banner-bg" aria-hidden="true">
          <img
            src="/images/ammachi-kitchen-jars.jpg"
            alt=""
            width="1600"
            height="893"
            data-parallax="8"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="ammachis-banner-content container-wide">
          <div className="ammachis-banner-inner">
            <p className="kicker kicker-light" data-reveal>
              <span className="kicker-index">02</span>
              <span className="kicker-rule" aria-hidden="true" />
              Ammachi&apos;s Recipe
            </p>
            <h2 className="ammachis-title" id="ammachis-title" data-reveal data-reveal-delay="0.08" aria-label="Ammachi's Recipe">
              <span className="line" aria-hidden="true">
                Ammachi&apos;s
              </span>
              <span className="line" aria-hidden="true">
                <em>Recipe</em>
              </span>
            </h2>
            <p className="ammachis-tagline" data-reveal data-reveal-delay="0.16">
              Authentic flavours, made with tradition.
            </p>
            <p className="ammachis-banner-copy" data-reveal data-reveal-delay="0.22">
              Pickles, thokku, podi and ready mixes — slow-crafted with time-honoured recipes and flavourful spices, just
              like home.
            </p>
            <div className="ammachis-banner-actions" data-reveal data-reveal-delay="0.28">
              <button type="button" className="btn btn-gold" onClick={() => onExplore('thokku')}>
                Explore the Range
                <ArrowDown size={15} strokeWidth={2.3} aria-hidden="true" />
              </button>
              <a href="#heritage" className="btn btn-outline-light">
                See how it&apos;s made
                <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
