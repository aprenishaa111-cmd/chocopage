const FLAVOURS = [
  'Persian Rose',
  'Passion Fruit',
  'Nanari',
  'Lemon & Ginger',
  'Lemon & Guava',
  'Grapes & Ginger',
  'Butterscotch',
  'Strawberry',
  'Pomegranate',
  'Pineapple',
  'Orange',
  'Grapes',
]

function Group() {
  return (
    <div className="marquee-group">
      {FLAVOURS.map((flavour) => (
        <span className="marquee-item" key={flavour}>
          {flavour}
          <span className="marquee-star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  )
}

export default function FlavorMarquee() {
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        <Group />
        <Group />
      </div>
    </div>
  )
}
