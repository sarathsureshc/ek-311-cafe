export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'matcha-tea' | 'mocktails' | 'breakfast' | 'croissants-pastries' | 'desserts';
  image: string;
  tags?: string[];
}

export const menuItems: MenuItem[] = [
  // COFFEE
  {
    id: 'v60-coffee',
    name: 'V60 Coffee',
    description: 'Hand-poured single origin specialty beans. Ask our baristas for the current seasonal origin and tasting notes.',
    price: 28,
    category: 'coffee',
    image: '/images/signature_v60.png',
    tags: ['Specialty', 'Pour Over', 'Barista Pick']
  },
  {
    id: 'iced-v60',
    name: 'Iced V60',
    description: 'Flash-chilled hand-poured single origin coffee served over a crystal-clear slow-melting ice sphere.',
    price: 30,
    category: 'coffee',
    image: '/images/signature_v60.png',
    tags: ['Specialty', 'Cold Brewed']
  },
  {
    id: 'cloud-espresso',
    name: 'Cloud Espresso',
    description: 'Double espresso extraction served under a signature fluffy float of chilled sweet cream, dusted with premium cocoa.',
    price: 32,
    category: 'coffee',
    image: '/images/signature_cloud.png',
    tags: ['Signature', 'House Craft', 'New']
  },
  {
    id: 'cortado',
    name: 'Cortado',
    description: 'A precise 1:1 ratio of double shot espresso and velvety, warm texturized microfoam.',
    price: 22,
    category: 'coffee',
    image: '/images/hero_coffee.png',
    tags: ['Classic']
  },
  {
    id: 'spanish-latte',
    name: 'Spanish Latte',
    description: 'Rich espresso combined with textured milk and a sweet blend of condensed milk, served hot or iced.',
    price: 26,
    category: 'coffee',
    image: '/images/hero_coffee.png',
    tags: ['Cozy Favorite']
  },

  // MATCHA & TEA
  {
    id: 'mango-matcha-latte',
    name: 'Mango Matcha Latte',
    description: 'Vibrant organic Uji ceremonial matcha green tea layered over fresh house-made mango purée and cold creamy milk.',
    price: 34,
    category: 'matcha-tea',
    image: '/images/signature_matcha.png',
    tags: ['Matcha Craft', 'Vibrant', 'Instagram Trend']
  },
  {
    id: 'strawberry-matcha-latte',
    name: 'Strawberry Matcha Latte',
    description: 'Organic Uji ceremonial matcha layered over fresh, slow-cooked strawberry compote and cold creamy milk.',
    price: 34,
    category: 'matcha-tea',
    image: '/images/signature_matcha.png',
    tags: ['Matcha Craft', 'Instagram Trend', 'Bestseller']
  },
  {
    id: 'cloud-matcha',
    name: 'Cloud Matcha',
    description: 'Ceremonial matcha whisked to perfection, topped with our signature sweet cream cloud foam.',
    price: 36,
    category: 'matcha-tea',
    image: '/images/signature_cloud.png',
    tags: ['Signature', 'Matcha Craft', 'Creamy']
  },
  {
    id: 'imperial-sencha',
    name: 'Imperial Sencha Green Tea',
    description: 'Hand-selected loose leaf Japanese green tea leaves brewed at an optimal temperature for a smooth finish.',
    price: 24,
    category: 'matcha-tea',
    image: '/images/gallery_3.png',
    tags: ['Organic', 'Loose Leaf']
  },

  // MOCKTAILS
  {
    id: 'passion-mojito',
    name: 'Passion Mojito',
    description: 'Effervescent and refreshing. Muddled passion fruit, sparkling soda water, fresh mint leaves, and lime slices.',
    price: 28,
    category: 'mocktails',
    image: '/images/signature_mojito.png',
    tags: ['Refreshing', 'Mocktail', 'Fruit-infused']
  },
  {
    id: 'espresso-tonic',
    name: 'Espresso Tonic',
    description: 'Crisp tonic water topped with a double shot of fruity single-origin espresso and a twist of dehydrated orange.',
    price: 26,
    category: 'mocktails',
    image: '/images/gallery_1.png',
    tags: ['Craft Drink', 'Refreshing']
  },
  {
    id: 'rosemary-berry-fizz',
    name: 'Rosemary Berry Fizz',
    description: 'Fresh blackberries and raspberries muddled with rosemary sprigs, soda, and fresh lime juice.',
    price: 28,
    category: 'mocktails',
    image: '/images/signature_mojito.png',
    tags: ['Mocktail', 'Botanical']
  },

  // BREAKFAST
  {
    id: 'acai-bowl',
    name: 'Açai Bowl',
    description: 'Thick blended premium organic açai berries, loaded with strawberries, blueberries, banana slices, house-made granola, toasted coconut, and honey drizzle.',
    price: 42,
    category: 'breakfast',
    image: '/images/signature_acai.png',
    tags: ['Organic', 'Superfood', 'Vibrant']
  },
  {
    id: 'avocado-sourdough',
    name: 'Avocado Sourdough Toast',
    description: 'Smashed Hass avocado, heirloom cherry tomatoes, organic feta cheese, and microgreens on toasted artisanal sourdough.',
    price: 46,
    category: 'breakfast',
    image: '/images/gallery_3.png',
    tags: ['Cozy Favorite', 'Artisanal']
  },
  {
    id: 'truffle-eggs',
    name: 'Truffle Scrambled Eggs',
    description: 'Fluffy organic scrambled eggs with black truffle paste, fresh chives, and shaved parmesan, served on a toasted buttered brioche.',
    price: 52,
    category: 'breakfast',
    image: '/images/gallery_4.png',
    tags: ['Gourmet', 'Truffle-infused']
  },

  // CROISSANTS & PASTRIES
  {
    id: 'croissant-chicken-bahorat',
    name: 'Croissant Chicken Bahorat',
    description: 'Freshly baked flaky, golden-brown croissant stuffed with spiced Bahorat chicken breast, baby spinach, and a garlic cream spread.',
    price: 38,
    category: 'croissants-pastries',
    image: '/images/signature_croissant.png',
    tags: ['Savory Pastry', 'Signature Roast']
  },
  {
    id: 'almond-croissant',
    name: 'Almond Croissant',
    description: 'Butter croissant filled with rich almond frangipane, topped with toasted flaked almonds and powdered sugar.',
    price: 24,
    category: 'croissants-pastries',
    image: '/images/gallery_4.png',
    tags: ['Classic Pastry', 'Freshly Baked']
  },
  {
    id: 'pistachio-rose-cruffin',
    name: 'Pistachio Rose Cruffin',
    description: 'Crisp layers of laminated croissant dough rolled in sugar, filled with local pistachio cream and infused with rosewater.',
    price: 26,
    category: 'croissants-pastries',
    image: '/images/gallery_4.png',
    tags: ['Boutique Sweet', 'Local Accent']
  },

  // DESSERTS
  {
    id: 'san-sebastian-cheesecake',
    name: 'San Sebastian Cheesecake',
    description: 'Creamy crustless baked cheesecake with a perfectly caramelized burnt top, served with a warm Belgian milk chocolate drizzle.',
    price: 36,
    category: 'desserts',
    image: '/images/gallery_4.png',
    tags: ['Caramelized', 'Rich', 'Bestseller']
  },
  {
    id: 'saffron-milk-cake',
    name: 'Saffron Milk Cake',
    description: 'Decadent, moist sponge cake soaked in saffron-infused organic milk, topped with a cloud of light whipped cream.',
    price: 38,
    category: 'desserts',
    image: '/images/gallery_3.png',
    tags: ['Cozy Favorite', 'Local Accent']
  },
  {
    id: 'tiramisu-cup',
    name: 'Tiramisu Cup',
    description: 'Traditional Italian tiramisu layered with espresso-soaked ladyfingers and creamy mascarpone, dusted with rich dark cocoa.',
    price: 34,
    category: 'desserts',
    image: '/images/gallery_3.png',
    tags: ['Classic', 'Espresso-infused']
  }
];

export const signatureHighlights = menuItems.filter(item => 
  ['v60-coffee', 'cloud-espresso', 'mango-matcha-latte', 'acai-bowl', 'croissant-chicken-bahorat', 'passion-mojito'].includes(item.id)
);
