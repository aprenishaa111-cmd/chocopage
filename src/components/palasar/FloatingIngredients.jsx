import { AnimatePresence, motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

export default function FloatingIngredients({ active, reducedMotion }) {
  return (
    <div className="ph-ingredients" aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.div
          key={active.id}
          className="ph-ingredient-set"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, ease: EASE }}
        >
          {active.ingredients.map((item) => (
            <div
              key={item.id}
              className="ph-ingredient"
              style={{
                '--x': item.x,
                '--y': item.y,
                '--size': `${item.size}px`,
                '--depth': item.depth,
                '--blur': `${item.blur}px`,
                '--dur': `${item.duration}s`,
                '--delay': `${item.delay}s`,
                '--float-y': `${item.floatY}px`,
                '--rot': `${item.rot}deg`,
                '--ing-origin': item.pos,
              }}
            >
              <div className="ph-ingredient-float">
                <div className="ph-ingredient-media">
                  {reducedMotion ? (
                    <img src={active.poster} alt="" style={{ objectPosition: item.pos }} />
                  ) : (
                    <video
                      src={active.video}
                      poster={active.poster}
                      muted
                      loop
                      autoPlay
                      playsInline
                      preload="metadata"
                      style={{ objectPosition: item.pos }}
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
