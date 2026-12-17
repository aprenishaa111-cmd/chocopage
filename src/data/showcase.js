import { products } from './products'
import { BRAND } from './site'

const FLAVOUR_DEFS = [
  {
    id: 'grapes-ginger',
    productId: 'grapes-ginger-syrup',
    name: 'Grapes & Ginger',
    accent: '#6B1E45',
    background: '#EAD9E2',
    ink: '#2f1025',
    bottle: '/bottles/grapes-ginger-bottle.png',
    video: '/videos/grapes-ginger.mp4',
    poster: '/images/palasar/grapes-ginger-poster.jpg',
    ingredients: [
      { id: 'grapes-left', pos: '12% 72%', x: '5%', y: '24%', size: 118, depth: 16, blur: 0, duration: 10, delay: 0, floatY: 16, rot: 5 },
      { id: 'grapes-low', pos: '2% 88%', x: '17%', y: '67%', size: 78, depth: -12, blur: 2, duration: 12, delay: -2, floatY: 12, rot: -4 },
      { id: 'ginger', pos: '88% 88%', x: '79%', y: '66%', size: 106, depth: 22, blur: 0, duration: 11, delay: -4, floatY: 18, rot: 6 },
      { id: 'grapes-high', pos: '94% 24%', x: '86%', y: '18%', size: 72, depth: -20, blur: 3, duration: 13, delay: -1, floatY: 13, rot: -5 },
      { id: 'grapes-top', pos: '32% 86%', x: '36%', y: '5%', size: 60, depth: 12, blur: 1.5, duration: 14, delay: -3, floatY: 10, rot: 4 },
    ],
  },
  {
    id: 'nanari',
    productId: 'nanari-syrup',
    name: 'Nanari',
    accent: '#A85A12',
    background: '#F1E0C4',
    ink: '#3a230d',
    bottle: '/bottles/nanari-bottle.png',
    video: '/videos/nanari.mp4',
    poster: '/images/palasar/nanari-poster.jpg',
    ingredients: [
      { id: 'root-left', pos: '28% 42%', x: '7%', y: '27%', size: 108, depth: 14, blur: 0, duration: 10.5, delay: -1, floatY: 15, rot: 5 },
      { id: 'root-mid', pos: '78% 43%', x: '82%', y: '29%', size: 96, depth: -18, blur: 1.5, duration: 12.5, delay: -3, floatY: 14, rot: -4 },
      { id: 'root-low', pos: '70% 77%', x: '80%', y: '66%', size: 88, depth: 24, blur: 0, duration: 11, delay: -5, floatY: 18, rot: 6 },
      { id: 'bark-left', pos: '14% 78%', x: '18%', y: '68%', size: 74, depth: -10, blur: 2.5, duration: 13, delay: -2, floatY: 12, rot: -5 },
      { id: 'leaves', pos: '46% 30%', x: '37%', y: '6%', size: 58, depth: 10, blur: 1.5, duration: 14, delay: -4, floatY: 10, rot: 4 },
    ],
  },
  {
    id: 'passion-fruit',
    productId: 'passion-fruit-syrup',
    name: 'Passion Fruit',
    accent: '#E0A10B',
    background: '#FBEFC2',
    ink: '#392904',
    bottle: '/bottles/passion-fruit-bottle.png',
    video: '/videos/passion-fruit.mp4',
    poster: '/images/palasar/passion-fruit-poster.jpg',
    ingredients: [
      { id: 'fruit-left', pos: '30% 28%', x: '6%', y: '24%', size: 112, depth: 16, blur: 0, duration: 10, delay: 0, floatY: 16, rot: 5 },
      { id: 'fruit-right', pos: '77% 52%', x: '82%', y: '28%', size: 100, depth: -16, blur: 0, duration: 11.5, delay: -3, floatY: 15, rot: -6 },
      { id: 'fruit-low', pos: '94% 86%', x: '80%', y: '66%', size: 94, depth: 22, blur: 1, duration: 12, delay: -5, floatY: 18, rot: 5 },
      { id: 'leaf-top', pos: '68% 20%', x: '40%', y: '5%', size: 64, depth: 10, blur: 1.5, duration: 14, delay: -2, floatY: 10, rot: -4 },
      { id: 'fruit-low-left', pos: '15% 72%', x: '18%', y: '69%', size: 76, depth: -12, blur: 2.5, duration: 13, delay: -4, floatY: 13, rot: 4 },
    ],
  },
  {
    id: 'persian-rose',
    productId: 'persian-rose-syrup',
    name: 'Persian Rose',
    accent: '#C4264A',
    background: '#F8D5DC',
    ink: '#3b101c',
    bottle: '/bottles/persian-rose-bottle.png',
    video: '/videos/persian-rose.mp4',
    poster: '/images/palasar/persian-rose-poster.jpg',
    ingredients: [
      { id: 'rose-left', pos: '19% 70%', x: '5%', y: '26%', size: 114, depth: 16, blur: 0, duration: 10.5, delay: -1, floatY: 16, rot: 5 },
      { id: 'rose-right', pos: '86% 76%', x: '82%', y: '28%', size: 104, depth: -18, blur: 0, duration: 12, delay: -3, floatY: 15, rot: -5 },
      { id: 'rose-top', pos: '14% 30%', x: '18%', y: '67%', size: 84, depth: 22, blur: 1.5, duration: 11.5, delay: -5, floatY: 17, rot: 6 },
      { id: 'petals', pos: '32% 43%', x: '39%', y: '5%', size: 64, depth: -10, blur: 2, duration: 14, delay: -2, floatY: 10, rot: -4 },
      { id: 'blossom', pos: '80% 30%', x: '76%', y: '66%', size: 76, depth: 12, blur: 2.5, duration: 13, delay: -4, floatY: 13, rot: 4 },
    ],
  },
]

export const SHOWCASE_FLAVOURS = FLAVOUR_DEFS.map((def) => {
  const product = products.find((item) => item.id === def.productId)
  const price = typeof product?.price === 'number' ? product.price : null
  const sizes = Array.isArray(product?.sizes) && product.sizes.length > 0 ? product.sizes : []

  return {
    ...def,
    product,
    price,
    priceLabel: price === null ? 'Price on request' : `Rs. ${price}`,
    sizesLabel: sizes.length > 0 ? sizes.join(' / ') : 'Sizes on request',
    shortText: product?.note || 'Product details coming soon.',
    url: product?.url || BRAND.collectionsAll,
    available: product?.available ?? null,
  }
}).filter((item) => item.id && item.bottle && item.video)
