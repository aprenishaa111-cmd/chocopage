// Real product catalogue sourced from https://chocogaarden.com/products.json
// Names, prices (INR), pack sizes, availability and photographs belong to ChocoGaarden.
// Prices and stock reflect the official store at build time.

export const CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'syrups', label: 'Syrups', house: 'Palasar' },
  { id: 'jellies', label: 'Jellies', house: 'Palasar' },
  { id: 'thokku', label: 'Thokku', house: "Ammachi's Recipe" },
  { id: 'pickles', label: 'Pickles', house: "Ammachi's Recipe" },
  { id: 'podi', label: 'Podi', house: "Ammachi's Recipe" },
  { id: 'mixes', label: 'Ready Mixes', house: "Ammachi's Recipe" },
]

export const products = [
  {
    "id": "tomato-thokku",
    "order": 0,
    "name": "Tomato Thokku",
    "collection": "ammachis",
    "category": "thokku",
    "categoryLabel": "Thokku",
    "price": 289,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/tomato-thokku.jpg",
    "note": "Rich, Tangy & Homestyle Goodness (250g) Add a burst of bold flavor to your meals with Ammachi’s Recipe Tomato Thokku . Made from ripe, juicy tomatoes…",
    "url": "https://chocogaarden.com/products/tomato-thokku"
  },
  {
    "id": "tender-jack-pickle",
    "order": 1,
    "name": "Tender Jack Pickle",
    "collection": "ammachis",
    "category": "pickles",
    "categoryLabel": "Pickles",
    "price": 257,
    "sizes": [
      "250 g"
    ],
    "available": false,
    "image": "/images/products/tender-jack-pickle.jpg",
    "note": "Tender Jack Pickle is a delightful preserve crafted from young jackfruit, delivering a tangy and savory flavor profile that complements both…",
    "url": "https://chocogaarden.com/products/tender-jack-pickle"
  },
  {
    "id": "sweet-spicy-mango-pickle",
    "order": 2,
    "name": "Sweet & Spicy mango Pickle",
    "collection": "ammachis",
    "category": "pickles",
    "categoryLabel": "Pickles",
    "price": 208,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/sweet-spicy-mango-pickle.jpg",
    "note": "Indulge in the perfect balance of sweetness and heat with our Sweet & Spicy Mango Pickle. Crafted from premium mangoes, this traditional condiment…",
    "url": "https://chocogaarden.com/products/sweet-spicy-mango-pickle"
  },
  {
    "id": "sukkitikai-night-shade-berry-thokku",
    "order": 3,
    "name": "Sukkitikai ( Night shade berry ) Thokku",
    "collection": "ammachis",
    "category": "thokku",
    "categoryLabel": "Thokku",
    "price": 287,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/sukkitikai-night-shade-berry-thokku.png",
    "note": "Sukkitikai Thokku is a traditional South Indian preserve made from nightshade berries, carefully crafted to deliver authentic flavors in every…",
    "url": "https://chocogaarden.com/products/sukkitikai-night-shade-berry-thokku"
  },
  {
    "id": "small-onion-pickle",
    "order": 4,
    "name": "Small Onion Pickle",
    "collection": "ammachis",
    "category": "pickles",
    "categoryLabel": "Pickles",
    "price": 257,
    "sizes": [
      "250"
    ],
    "available": true,
    "image": "/images/products/small-onion-pickle.jpg",
    "note": "Tangy and crisp small onion pickles, perfectly spiced and ready to elevate your meals. Made with hand-selected onions and traditional pickling…",
    "url": "https://chocogaarden.com/products/small-onion-pickle"
  },
  {
    "id": "strawberry-jelly",
    "order": 5,
    "name": "Strawberry Jelly",
    "collection": "palasar",
    "category": "jellies",
    "categoryLabel": "Jellies",
    "price": 320,
    "sizes": [
      "250 g"
    ],
    "available": false,
    "image": "/images/products/strawberry-jelly.png",
    "note": "Made with real strawberries — sweet, vibrant and irresistibly fruity in every spoonful.",
    "url": "https://chocogaarden.com/products/strawberry-jelly"
  },
  {
    "id": "shredded-mango-pickle",
    "order": 6,
    "name": "Shredded Mango Pickle",
    "collection": "ammachis",
    "category": "pickles",
    "categoryLabel": "Pickles",
    "price": 317,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/shredded-mango-pickle.jpg",
    "note": "Experience the perfect balance of sweet, sour, and spicy with our Shredded Mango Pickle. Crafted from premium raw mangoes finely shredded and infused…",
    "url": "https://chocogaarden.com/products/shredded-mango-pickle"
  },
  {
    "id": "prawn-pickle",
    "order": 7,
    "name": "Prawn pickle",
    "collection": "ammachis",
    "category": "pickles",
    "categoryLabel": "Pickles",
    "price": 1232,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/prawn-pickle.jpg",
    "note": "Succulent prawns marinated in a bold blend of spices, tangy vinegar, and aromatic herbs create this traditional pickle that bursts with flavor. Each…",
    "url": "https://chocogaarden.com/products/prawn-pickle"
  },
  {
    "id": "pomegranate-jelly",
    "order": 8,
    "name": "Pomegranate Jelly",
    "collection": "palasar",
    "category": "jellies",
    "categoryLabel": "Jellies",
    "price": 537,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/pomegranate-jelly.jpg",
    "note": "Rich, tangy-sweet pomegranate in a smooth, luscious set with a vibrant red hue.",
    "url": "https://chocogaarden.com/products/pomegranate-jelly"
  },
  {
    "id": "pineapple-payasam-mix",
    "order": 9,
    "name": "Pineapple Payasam Mix",
    "collection": "ammachis",
    "category": "mixes",
    "categoryLabel": "Ready Mixes",
    "price": 166,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/pineapple-payasam-mix.jpg",
    "note": "Pineapple Payasam Mix brings the tropical sweetness of fresh pineapple to this beloved South Indian dessert. This convenient blend combines premium…",
    "url": "https://chocogaarden.com/products/pineapple-payasam-mix"
  },
  {
    "id": "pineapple-thokku",
    "order": 10,
    "name": "Pineapple Thokku",
    "collection": "ammachis",
    "category": "thokku",
    "categoryLabel": "Thokku",
    "price": 257,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/pineapple-thokku.jpg",
    "note": "Sweet, Tangy & Spicy Fusion (250g) Indulge in a delightful blend of sweetness and spice with Ammachi’s Recipe Pineapple Thokku . Crafted using juicy…",
    "url": "https://chocogaarden.com/products/pineapple-thokku"
  },
  {
    "id": "persian-rose-syrup",
    "order": 11,
    "name": "Persian Rose Syrup",
    "collection": "palasar",
    "category": "syrups",
    "categoryLabel": "Syrups",
    "price": 271,
    "sizes": [
      "500 ml",
      "1000 ml"
    ],
    "available": true,
    "image": "/images/products/persian-rose-syrup.png",
    "note": "A floral, aromatic concentrate — made to elevate chilled milk, coolers and desserts.",
    "url": "https://chocogaarden.com/products/persian-rose-syrup"
  },
  {
    "id": "pineapple-jelly",
    "order": 12,
    "name": "Pineapple Jelly",
    "collection": "palasar",
    "category": "jellies",
    "categoryLabel": "Jellies",
    "price": 264,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/pineapple-jelly.png",
    "note": "Bright, tropical and delightfully sweet — the refreshing taste of real pineapple.",
    "url": "https://chocogaarden.com/products/pineapple-jelly"
  },
  {
    "id": "passion-fruit-syrup",
    "order": 13,
    "name": "Passion Fruit Syrup",
    "collection": "palasar",
    "category": "syrups",
    "categoryLabel": "Syrups",
    "price": 283,
    "sizes": [
      "500 ml",
      "1000 ml"
    ],
    "available": true,
    "image": "/images/products/passion-fruit-syrup.png",
    "note": "Tropical sweetness with a tangy zing, bursting with the freshness of real passion fruit.",
    "url": "https://chocogaarden.com/products/passion-fruit-syrup"
  },
  {
    "id": "orange-jelly",
    "order": 14,
    "name": "Orange Jelly",
    "collection": "palasar",
    "category": "jellies",
    "categoryLabel": "Jellies",
    "price": 346,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/orange-jelly.jpg",
    "note": "Sweet citrus sunshine from real oranges, captured in every spoonful.",
    "url": "https://chocogaarden.com/products/orange-jelly"
  },
  {
    "id": "onion-thokku",
    "order": 15,
    "name": "Onion Thokku",
    "collection": "ammachis",
    "category": "thokku",
    "categoryLabel": "Thokku",
    "price": 287,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/onion-thokku.jpg",
    "note": "Traditional South Indian Flavour | 250g Bring home the taste of authentic homemade cooking with Ammaachi’s Recipe Onion Thokku – a rich, spicy, and…",
    "url": "https://chocogaarden.com/products/onion-thokku"
  },
  {
    "id": "nanari-syrup",
    "order": 16,
    "name": "Nanari Syrup",
    "collection": "palasar",
    "category": "syrups",
    "categoryLabel": "Syrups",
    "price": 309,
    "sizes": [
      "500 ml",
      "1000 ml"
    ],
    "available": true,
    "image": "/images/products/nanari-syrup.jpg",
    "note": "A timeless South Indian classic, made from freshly pressed nanari roots (sarsaparilla).",
    "url": "https://chocogaarden.com/products/nanari-syrup"
  },
  {
    "id": "mix-veg-pickle",
    "order": 17,
    "name": "Mixed Veg Pickle",
    "collection": "ammachis",
    "category": "pickles",
    "categoryLabel": "Pickles",
    "price": 332,
    "sizes": [
      "250 g"
    ],
    "available": false,
    "image": "/images/products/mix-veg-pickle.jpg",
    "note": "Tangy, Spicy & Loaded with Goodness (250g) Add a burst of color and flavor to your meals with Ammachi’s Recipe Mix Veg Pickle . Made with a vibrant…",
    "url": "https://chocogaarden.com/products/mix-veg-pickle"
  },
  {
    "id": "lemon-guava-syrup",
    "order": 18,
    "name": "Lemon & Guava Syrup",
    "collection": "palasar",
    "category": "syrups",
    "categoryLabel": "Syrups",
    "price": 326,
    "sizes": [
      "500 ml",
      "1000 ml"
    ],
    "available": true,
    "image": "/images/products/lemon-guava-syrup.jpg",
    "note": "Real guava and zesty lemon, fused into a vibrant sweet-and-tangy pour.",
    "url": "https://chocogaarden.com/products/lemon-guava-syrup"
  },
  {
    "id": "kongu-nadu-tomato-kulambu-mix",
    "order": 19,
    "name": "Kongu Nadu Tomato Kulambu Mix",
    "collection": "ammachis",
    "category": "mixes",
    "categoryLabel": "Ready Mixes",
    "price": 225,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/kongu-nadu-tomato-kulambu-mix.jpg",
    "note": "Kongu Nadu Tomato Kulambu Mix brings authentic South Indian flavors to your kitchen with this traditional spice blend. Crafted to perfection, this…",
    "url": "https://chocogaarden.com/products/kongu-nadu-tomato-kulambu-mix"
  },
  {
    "id": "kongu-nadu-paruppu-podi",
    "order": 20,
    "name": "Kongu Nadu Paruppu Podi",
    "collection": "ammachis",
    "category": "podi",
    "categoryLabel": "Podi",
    "price": 167,
    "sizes": [
      "200 g"
    ],
    "available": true,
    "image": "/images/products/kongu-nadu-paruppu-podi.jpg",
    "note": "Kongu Nadu Paruppu Podi is a traditional spice blend originating from the Kongu region of Tamil Nadu. This aromatic powder combines roasted lentils,…",
    "url": "https://chocogaarden.com/products/kongu-nadu-paruppu-podi"
  },
  {
    "id": "lemon-ginger-syrup",
    "order": 21,
    "name": "Lemon & Ginger Syrup",
    "collection": "palasar",
    "category": "syrups",
    "categoryLabel": "Syrups",
    "price": 328,
    "sizes": [
      "500 ml",
      "1000 ml"
    ],
    "available": true,
    "image": "/images/products/lemon-ginger-syrup.jpg",
    "note": "Zesty lemon meets a warm kick of ginger in a refreshing blend made with real fruits.",
    "url": "https://chocogaarden.com/products/lemon-ginger-syrup"
  },
  {
    "id": "kongu-nadu-multi-millet-paniyaram-mix",
    "order": 22,
    "name": "Kongu Nadu Multi Millet Paniyaram Mix",
    "collection": "ammachis",
    "category": "mixes",
    "categoryLabel": "Ready Mixes",
    "price": 140,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/kongu-nadu-multi-millet-paniyaram-mix.png",
    "note": "Kongu Nadu Multi Millet Paniyaram Mix brings traditional South Indian flavours to your kitchen with a wholesome blend of nutritious millets. This…",
    "url": "https://chocogaarden.com/products/kongu-nadu-multi-millet-paniyaram-mix"
  },
  {
    "id": "kongu-nadu-milet-dosa-mix",
    "order": 23,
    "name": "Kongu Nadu Milet Dosa Mix",
    "collection": "ammachis",
    "category": "mixes",
    "categoryLabel": "Ready Mixes",
    "price": 146,
    "sizes": [],
    "available": true,
    "image": null,
    "note": "Kongu Nadu Millet Dosa Mix brings authentic South Indian flavours to your kitchen with a wholesome blend of nutritious millets. This traditional dosa…",
    "url": "https://chocogaarden.com/products/kongu-nadu-milet-dosa-mix"
  },
  {
    "id": "kongu-nadu-kollu-rasam-mix",
    "order": 24,
    "name": "Kongu Nadu kollu Rasam Mix",
    "collection": "ammachis",
    "category": "mixes",
    "categoryLabel": "Ready Mixes",
    "price": 298,
    "sizes": [
      "250 g"
    ],
    "available": false,
    "image": "/images/products/kongu-nadu-kollu-rasam-mix.jpg",
    "note": "Kongu Nadu kollu Rasam Mix brings authentic South Indian flavours to your kitchen. This traditional spice blend combines aromatic fenugreek seeds,…",
    "url": "https://chocogaarden.com/products/kongu-nadu-kollu-rasam-mix"
  },
  {
    "id": "kongu-nadu-fish-kulambu-mix",
    "order": 25,
    "name": "Kongu Nadu Fish Kulambu Mix",
    "collection": "ammachis",
    "category": "mixes",
    "categoryLabel": "Ready Mixes",
    "price": 305,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/kongu-nadu-fish-kulambu-mix.jpg",
    "note": "Kongu Nadu Fish Kulambu Mix brings authentic South Indian flavours to your kitchen with this traditional spice blend. Carefully crafted to capture…",
    "url": "https://chocogaarden.com/products/kongu-nadu-fish-kulambu-mix"
  },
  {
    "id": "kongu-nadu-idli-podi",
    "order": 26,
    "name": "Kongu Nadu Idli Podi",
    "collection": "ammachis",
    "category": "podi",
    "categoryLabel": "Podi",
    "price": 243,
    "sizes": [
      "200 g"
    ],
    "available": true,
    "image": "/images/products/kongu-nadu-idli-podi.jpg",
    "note": "Kongu Nadu Idli Podi is a traditional South Indian spice blend crafted to elevate your idli experience. This aromatic powder combines roasted…",
    "url": "https://chocogaarden.com/products/kongu-nadu-idli-podi"
  },
  {
    "id": "kongu-nadu-egg-kulambu-mix",
    "order": 27,
    "name": "Kongu Nadu Egg Kulambu Mix",
    "collection": "ammachis",
    "category": "mixes",
    "categoryLabel": "Ready Mixes",
    "price": 247,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/kongu-nadu-egg-kulambu-mix.jpg",
    "note": "Kongu Nadu Egg Kulambu Mix brings authentic South Indian flavors to your kitchen with this traditional spice blend. Carefully crafted to capture the…",
    "url": "https://chocogaarden.com/products/kongu-nadu-egg-kulambu-mix"
  },
  {
    "id": "kongu-nadu-drumstick-leaf-podi",
    "order": 28,
    "name": "Kongu Nadu Drumstick Leaf Podi",
    "collection": "ammachis",
    "category": "podi",
    "categoryLabel": "Podi",
    "price": 203,
    "sizes": [
      "200 g"
    ],
    "available": true,
    "image": "/images/products/kongu-nadu-drumstick-leaf-podi.jpg",
    "note": "Kongu Nadu Drumstick Leaf Podi is a traditional spice blend crafted from sun-dried drumstick leaves, bringing authentic regional flavors to your…",
    "url": "https://chocogaarden.com/products/kongu-nadu-drumstick-leaf-podi"
  },
  {
    "id": "kongu-nadu-arisi-paruppu-sadham-mix",
    "order": 29,
    "name": "Kongu Nadu Arisi Paruppu Sadham Mix",
    "collection": "ammachis",
    "category": "mixes",
    "categoryLabel": "Ready Mixes",
    "price": 213,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/kongu-nadu-arisi-paruppu-sadham-mix.jpg",
    "note": "Kongu Nadu Arisi Paruppu Sadham Mix is a traditional South Indian rice and lentil blend crafted to simplify home cooking. This ready-to-use mix…",
    "url": "https://chocogaarden.com/products/kongu-nadu-arisi-paruppu-sadham-mix"
  },
  {
    "id": "kongu-nadu-curry-leaf-podi",
    "order": 30,
    "name": "Kongu Nadu Curry Leaf Podi",
    "collection": "ammachis",
    "category": "podi",
    "categoryLabel": "Podi",
    "price": 255,
    "sizes": [
      "200 g"
    ],
    "available": true,
    "image": "/images/products/kongu-nadu-curry-leaf-podi.jpg",
    "note": "Kongu Nadu Curry Leaf Podi is a traditional spice blend that brings authentic South Indian flavors to your kitchen. This aromatic powder combines…",
    "url": "https://chocogaarden.com/products/kongu-nadu-curry-leaf-podi"
  },
  {
    "id": "kongu-nadu-adai-mix",
    "order": 31,
    "name": "Kongu Nadu Adai Mix",
    "collection": "ammachis",
    "category": "mixes",
    "categoryLabel": "Ready Mixes",
    "price": 189,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/kongu-nadu-adai-mix.jpg",
    "note": "Kongu Nadu Adai Mix brings authentic South Indian flavours to your kitchen. This traditional blend combines carefully selected ingredients to create…",
    "url": "https://chocogaarden.com/products/kongu-nadu-adai-mix"
  },
  {
    "id": "jackfruit-payasam-mix",
    "order": 32,
    "name": "Jackfruit Payasam Mix",
    "collection": "ammachis",
    "category": "mixes",
    "categoryLabel": "Ready Mixes",
    "price": 248,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/jackfruit-payasam-mix.jpg",
    "note": "Jackfruit Payasam Mix brings the authentic taste of Kerala's beloved dessert to your kitchen. This carefully blended mix combines tender jackfruit…",
    "url": "https://chocogaarden.com/products/jackfruit-payasam-mix"
  },
  {
    "id": "inji-puli-pickle",
    "order": 33,
    "name": "Inji Puli Pickle",
    "collection": "ammachis",
    "category": "pickles",
    "categoryLabel": "Pickles",
    "price": 248,
    "sizes": [
      "250 g"
    ],
    "available": false,
    "image": "/images/products/inji-puli-pickle.jpg",
    "note": "Sweet, Spicy & Tangy Kerala Classic (250g) Bring home the authentic taste of Kerala with Ammachi’s Recipe Inji Puli Pickle – a rich, flavorful blend…",
    "url": "https://chocogaarden.com/products/inji-puli-pickle"
  },
  {
    "id": "grapes-ginger-syrup",
    "order": 34,
    "name": "Grapes & Ginger Syrup",
    "collection": "palasar",
    "category": "syrups",
    "categoryLabel": "Syrups",
    "price": 253,
    "sizes": [
      "500 ml",
      "1000 ml"
    ],
    "available": true,
    "image": "/images/products/grapes-ginger-syrup.jpg",
    "note": "Juicy grapes meet a warm kick of ginger — bold, refreshing and made for the occasion.",
    "url": "https://chocogaarden.com/products/grapes-ginger-syrup"
  },
  {
    "id": "grapes-jelly",
    "order": 35,
    "name": "Grapes Jelly",
    "collection": "palasar",
    "category": "jellies",
    "categoryLabel": "Jellies",
    "price": 264,
    "sizes": [
      "250 g"
    ],
    "available": false,
    "image": "/images/products/grapes-jelly.png",
    "note": "Naturally sweet real grapes with a smooth texture and rich purple hue.",
    "url": "https://chocogaarden.com/products/grapes-jelly"
  },
  {
    "id": "garlic-pickle",
    "order": 36,
    "name": "Garlic Pickle",
    "collection": "ammachis",
    "category": "pickles",
    "categoryLabel": "Pickles",
    "price": 297,
    "sizes": [
      "250"
    ],
    "available": true,
    "image": "/images/products/garlic-pickle.jpg",
    "note": "Savor the bold, tangy flavor of our Garlic Pickle—a traditional condiment crafted with fresh garlic cloves and aromatic spices. Each jar delivers a…",
    "url": "https://chocogaarden.com/products/garlic-pickle"
  },
  {
    "id": "drumstick-flower-thokku",
    "order": 37,
    "name": "Drumstick Flower Thokku",
    "collection": "ammachis",
    "category": "thokku",
    "categoryLabel": "Thokku",
    "price": 390,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/drumstick-flower-thokku.png",
    "note": "Drumstick Flower Thokku is a traditional South Indian condiment crafted from tender drumstick flowers, blended with aromatic spices and tangy…",
    "url": "https://chocogaarden.com/products/drumstick-flower-thokku"
  },
  {
    "id": "drumstick-pickle",
    "order": 38,
    "name": "Drumstick Pickle",
    "collection": "ammachis",
    "category": "pickles",
    "categoryLabel": "Pickles",
    "price": 257,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/drumstick-pickle.jpg",
    "note": "Bold, Aromatic & Traditionally Crafted (250g) Savor the distinctive taste of Ammachi’s Recipe Drumstick Pickle , a unique South Indian specialty made…",
    "url": "https://chocogaarden.com/products/drumstick-pickle"
  },
  {
    "id": "citron-pickle",
    "order": 39,
    "name": "Citron pickle",
    "collection": "ammachis",
    "category": "pickles",
    "categoryLabel": "Pickles",
    "price": 234,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/citron-pickle.jpg",
    "note": "Tangy and refreshing citron pickle that brings a burst of zesty flavor to every meal. Made with fresh citron fruits, this traditional pickle combines…",
    "url": "https://chocogaarden.com/products/citron-pickle"
  },
  {
    "id": "coriander-thokku",
    "order": 40,
    "name": "Coriander Thokku",
    "collection": "ammachis",
    "category": "thokku",
    "categoryLabel": "Thokku",
    "price": 317,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/coriander-thokku.jpg",
    "note": "Fresh & Flavorful Traditional Pickle (250g) Experience the vibrant taste of freshly ground coriander blended with authentic South Indian spices in…",
    "url": "https://chocogaarden.com/products/coriander-thokku"
  },
  {
    "id": "chicken-pickle",
    "order": 41,
    "name": "Chicken Pickle",
    "collection": "ammachis",
    "category": "pickles",
    "categoryLabel": "Pickles",
    "price": 887,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/chicken-pickle.jpg",
    "note": "Authentic Homemade Taste in Every Bite Bring home the rich, bold flavors of tradition with Ammachi’s Recipe Chicken Pickle . Crafted using…",
    "url": "https://chocogaarden.com/products/chicken-pickle"
  },
  {
    "id": "butterscotch-syrup",
    "order": 42,
    "name": "Butterscotch Syrup",
    "collection": "palasar",
    "category": "syrups",
    "categoryLabel": "Syrups",
    "price": 309,
    "sizes": [
      "500 ml",
      "1000 ml"
    ],
    "available": true,
    "image": "/images/products/butterscotch-syrup.jpg",
    "note": "Rich, creamy caramelised sweetness for your favourite drinks and desserts.",
    "url": "https://chocogaarden.com/products/butterscotch-syrup"
  },
  {
    "id": "bilimbi-pickle",
    "order": 43,
    "name": "Bilimbi Pickle",
    "collection": "ammachis",
    "category": "pickles",
    "categoryLabel": "Pickles",
    "price": 238,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/bilimbi-pickle.jpg",
    "note": "Authentic Tangy Delight (250g) Experience the bold and unique taste of tradition with Ammachi’s Recipe Bilimbi Pickle . Made from fresh bilimbi…",
    "url": "https://chocogaarden.com/products/bilimbi-pickle"
  },
  {
    "id": "banana-blossom-thokku",
    "order": 44,
    "name": "Banana Blossom Thokku",
    "collection": "ammachis",
    "category": "thokku",
    "categoryLabel": "Thokku",
    "price": 326,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/banana-blossom-thokku.png",
    "note": "Banana Blossom Thokku is a traditional South Indian condiment crafted from tender banana blossoms, aromatic spices, and tangy flavors. This versatile…",
    "url": "https://chocogaarden.com/products/banana-blossom-thokku"
  },
  {
    "id": "amla-thokku",
    "order": 45,
    "name": "Amla Thokku",
    "collection": "ammachis",
    "category": "thokku",
    "categoryLabel": "Thokku",
    "price": 259,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/amla-thokku.jpg",
    "note": "Traditional Indian Gooseberry Pickle (250g) Bring home the authentic taste of tradition with Ammachi’s Recipe Amla Thokku , a flavorful South…",
    "url": "https://chocogaarden.com/products/amla-thokku"
  },
  {
    "id": "amla-pickle",
    "order": 46,
    "name": "Amla Pickle",
    "collection": "ammachis",
    "category": "pickles",
    "categoryLabel": "Pickles",
    "price": 317,
    "sizes": [
      "250 g"
    ],
    "available": true,
    "image": "/images/products/amla-pickle.jpg",
    "note": "Tangy and nutritious Amla Pickle brings the goodness of Indian gooseberries to your table. Bursting with vitamin C and antioxidants, this traditional…",
    "url": "https://chocogaarden.com/products/amla-pickle"
  }
]
